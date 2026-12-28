<button
  type="button"
  className="btn btn-outline-danger w-100 mt-2 py-2 fw-semibold"
  onClick={async () => {
    try {
      setLoading(true);
      const res = await api.post("/admin/demo-login");
      localStorage.setItem("token", res.data.token);
      toast.success("Logged into Demo Admin Mode");
      navigate("/admin-dashboard");
    } catch {
      toast.error("Demo login failed");
    } finally {
      setLoading(false);
    }
  }}
  disabled={loading}
>
  Try 1-Click Demo Admin
</button>
