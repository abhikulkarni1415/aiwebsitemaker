import {
  collection,
  collectionGroup,
  getDocs,
  limit,
  orderBy,
  query,
} from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function formatDate(value) {
  if (!value) return "-";
  if (typeof value.toDate === "function") {
    return value.toDate().toLocaleString();
  }
  return String(value);
}

function AdminPage() {
  const { adminProfile, signOutAdmin } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [adminError, setAdminError] = useState("");
  const [stats, setStats] = useState({
    users: 0,
    generatedSites: 0,
    contactSubmissions: 0,
    payments: 0,
  });
  const [recentSubmissions, setRecentSubmissions] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [pausedGeneration, setPausedGeneration] = useState(false);

  useEffect(() => {
    setPausedGeneration(localStorage.getItem("admin_generation_paused") === "true");
  }, []);

  useEffect(() => {
    let active = true;

    async function loadAdminData() {
      setIsLoading(true);
      setAdminError("");

      try {
        const [usersSnap, sitesSnap, submissionsSnap, paymentsSnap] = await Promise.all([
          getDocs(collection(db, "users")),
          getDocs(collectionGroup(db, "generatedSites")),
          getDocs(query(collection(db, "contactSubmissions"), orderBy("createdAt", "desc"), limit(12))),
          getDocs(query(collectionGroup(db, "payments"), orderBy("createdAt", "desc"), limit(12))),
        ]);

        if (!active) return;

        setStats({
          users: usersSnap.size,
          generatedSites: sitesSnap.size,
          contactSubmissions: submissionsSnap.size,
          payments: paymentsSnap.size,
        });

        setRecentSubmissions(
          submissionsSnap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })),
        );

        setRecentPayments(
          paymentsSnap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })),
        );
      } catch (error) {
        if (!active) return;
        setAdminError(error?.message || "Unable to load admin data.");
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadAdminData();

    return () => {
      active = false;
    };
  }, []);

  const estimatedRevenue = useMemo(() => {
    const paid = recentPayments.filter((item) => item?.status === "paid").length;
    return paid * 29;
  }, [recentPayments]);

  function toggleGenerationPause() {
    const next = !pausedGeneration;
    setPausedGeneration(next);
    localStorage.setItem("admin_generation_paused", String(next));
  }

  return (
    <main className="screen admin-screen">
      <header className="panel admin-header">
        <div>
          <p className="eyebrow">Admin Panel</p>
          <h1>Platform Control Center</h1>
          <p className="subtext">Signed in as {adminProfile?.email || "admin"}</p>
        </div>
        <div className="admin-header-actions">
          <Link className="ghost-button" to="/dashboard">User Dashboard</Link>
          <button className="ghost-button" type="button" onClick={signOutAdmin}>Log Out</button>
        </div>
      </header>

      <section className="admin-stats-grid">
        <article className="panel admin-stat-card">
          <p className="admin-stat-label">Registered Users</p>
          <p className="admin-stat-value">{stats.users}</p>
        </article>
        <article className="panel admin-stat-card">
          <p className="admin-stat-label">Generated Websites</p>
          <p className="admin-stat-value">{stats.generatedSites}</p>
        </article>
        <article className="panel admin-stat-card">
          <p className="admin-stat-label">Contact Submissions</p>
          <p className="admin-stat-value">{stats.contactSubmissions}</p>
        </article>
        <article className="panel admin-stat-card">
          <p className="admin-stat-label">Estimated Revenue</p>
          <p className="admin-stat-value">${estimatedRevenue}</p>
        </article>
      </section>

      <section className="admin-grid">
        <article className="panel admin-control-card">
          <h2>System Controls</h2>
          <p className="subtext">Temporary operational controls for launch readiness.</p>
          <button className="primary-button" type="button" onClick={toggleGenerationPause}>
            {pausedGeneration ? "Resume Website Generation" : "Pause Website Generation"}
          </button>
          <p className="subtext admin-control-status">
            Generation is currently <strong>{pausedGeneration ? "PAUSED" : "ACTIVE"}</strong>
          </p>
          {adminError ? <p className="error-text">{adminError}</p> : null}
          {isLoading ? <p className="subtext">Loading latest analytics...</p> : null}
        </article>

        <article className="panel admin-table-card">
          <h2>Recent Contact Submissions</h2>
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {recentSubmissions.length === 0 ? (
                  <tr>
                    <td colSpan={3}>No submissions found.</td>
                  </tr>
                ) : (
                  recentSubmissions.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name || "-"}</td>
                      <td>{item.email || "-"}</td>
                      <td>{formatDate(item.createdAt)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </article>

        <article className="panel admin-table-card">
          <h2>Recent Payments</h2>
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {recentPayments.length === 0 ? (
                  <tr>
                    <td colSpan={4}>No payments found.</td>
                  </tr>
                ) : (
                  recentPayments.map((item) => (
                    <tr key={item.id}>
                      <td>{item.plan || "deployment-basic"}</td>
                      <td>{item.status || "-"}</td>
                      <td>${item.amount || 0}</td>
                      <td>{formatDate(item.createdAt)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </main>
  );
}

export default AdminPage;
