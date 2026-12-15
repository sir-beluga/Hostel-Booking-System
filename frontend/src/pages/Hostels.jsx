import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import { createHostel, deleteHostel, getHostels, updateHostel } from "../api/hostels";

const emptyForm = { name: "", area: "", price: "" };

export default function Hostels() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [hostels, setHostels] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      setHostels(await getHostels());
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    getHostels()
      .then((data) => { if (active) setHostels(data); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  function startCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function startEdit(hostel) {
    setEditingId(hostel.id);
    setForm({ name: hostel.name, area: hostel.area, price: String(hostel.price) });
    setError("");
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const data = { ...form, name: form.name.trim(), area: form.area.trim(), price: Number(form.price) };
      if (editingId) await updateHostel(editingId, data);
      else await createHostel(data);
      setShowForm(false);
      setNotice(editingId ? "Hostel updated." : "Hostel added.");
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(hostel) {
    if (!window.confirm(`Delete ${hostel.name}?`)) return;
    setError("");
    setNotice("");
    try {
      await deleteHostel(hostel.id);
      setNotice("Hostel deleted.");
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Hostels</h1>
          <p className="mt-1 text-slate-600">Browse available hostels and monthly prices.</p>
        </div>
        {isAdmin && <Button onClick={startCreate}>Add hostel</Button>}
      </div>

      <div className="mt-5 space-y-3">
        <Alert>{error}</Alert>
        <Alert type="success">{notice}</Alert>
        {showForm && isAdmin && (
          <Card>
            <h2 className="text-lg font-semibold text-slate-900">{editingId ? "Edit hostel" : "Add a hostel"}</h2>
            <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-3">
              <Input id="hostel-name" label="Hostel name" required minLength={2} maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input id="hostel-area" label="Area" required minLength={2} maxLength={100} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
              <Input id="hostel-price" label="Monthly price (NPR)" type="number" required min="1" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <div className="flex gap-2 sm:col-span-3">
                <Button type="submit" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "Add hostel"}</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
            </form>
          </Card>
        )}
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading hostels...</p>}
        {!loading && !error && hostels.length === 0 && <p className="text-slate-600">No hostels found.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hostels.map((hostel) => (
            <Card key={hostel.id}>
              <h2 className="text-lg font-semibold text-slate-900">{hostel.name}</h2>
              <p className="mt-1 text-slate-600">Area: {hostel.area}</p>
              <p className="mt-1 font-medium text-brand-700">NPR {Number(hostel.price).toLocaleString()} / month</p>
              {isAdmin && <div className="mt-4 flex gap-2"><Button variant="outline" onClick={() => startEdit(hostel)}>Edit</Button><Button variant="ghost" onClick={() => handleDelete(hostel)}>Delete</Button></div>}
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
