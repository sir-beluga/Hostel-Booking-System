import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/client";

export default function Dashboard() {
  const { user } = useAuth();
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/hostels")
      .then((data) => setHostels(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Welcome, {user.name}
      </h1>
      <p className="mt-1 text-slate-600">
        Role: {user.role}. Username: @{user.username}.
        {user.created_at
          ? ` Member since ${new Date(user.created_at).toLocaleDateString()}.`
          : ""}
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Hostels</h2>
      <p className="mt-1 text-sm text-slate-600">
        This list comes from a protected API route.
      </p>

      <div className="mt-4">
        {loading && <p className="text-slate-600">Loading hostels...</p>}
        <Alert>{error}</Alert>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hostels.map((hostel) => (
            <Card key={hostel.id}>
              <p className="text-lg font-semibold text-slate-900">
                {hostel.name}
              </p>
              <p className="mt-1 text-slate-600">Area: {hostel.area}</p>
              <p className="mt-1 font-medium text-brand-700">
                NPR {hostel.price} / month
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
