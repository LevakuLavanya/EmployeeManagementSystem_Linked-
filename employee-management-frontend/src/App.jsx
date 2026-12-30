import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createEmployee,
  getEmployees,
  removeEmployee,
  updateEmployee,
} from "./api.js";

const EMPTY_FORM = { name: "", age: "", email: "", salary: "" };

function initials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function formatNumber(value) {
  if (value === "" || value == null || !Number.isFinite(Number(value))) return "—";
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function EmployeeForm({ employee, saving, error, onClose, onSubmit }) {
  const [values, setValues] = useState(() =>
    employee
      ? {
          name: employee.name ?? "",
          age: employee.age === "" ? "" : String(employee.age),
          email: employee.email ?? "",
          salary: employee.salary === "" ? "" : String(employee.salary),
        }
      : EMPTY_FORM,
  );
  const [validationError, setValidationError] = useState("");

  function change(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const age = Number(values.age);
    const salary = Number(values.salary);

    if (name.length < 2) {
      setValidationError("Enter a name with at least 2 characters.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError("Enter a valid email address.");
      return;
    }
    if (values.age === "" || !Number.isInteger(age) || age < 0 || age > 120) {
      setValidationError("Enter a whole-number age between 0 and 120.");
      return;
    }
    if (values.salary === "" || !Number.isFinite(salary) || salary < 0) {
      setValidationError("Enter a valid, non-negative salary.");
      return;
    }

    setValidationError("");
    onSubmit({
      name,
      age,
      email,
      salary,
    });
  }

  return (
    <div className="modal-scrim" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose();
    }}>
      <section
        aria-labelledby="employee-form-title"
        aria-modal="true"
        className="dialog form-dialog"
        role="dialog"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{employee ? "EMPLOYEE DETAILS" : "NEW RECORD"}</p>
            <h2 id="employee-form-title">
              {employee ? "Edit employee" : "Add an employee"}
            </h2>
            <p className="dialog-subtitle">
              Keep your team directory accurate and up to date.
            </p>
          </div>
          <button
            aria-label="Close dialog"
            className="icon-button close-button"
            disabled={saving}
            onClick={onClose}
            type="button"
          >
            <Icon name="close" />
          </button>
        </div>

        <form className="employee-form" onSubmit={submit} noValidate>
          <label className="field field-wide">
            <span>Full name <span className="required">*</span></span>
            <input
              autoComplete="name"
              autoFocus
              maxLength={100}
              name="name"
              onChange={change}
              placeholder="e.g. Jordan Lee"
              required
              value={values.name}
            />
          </label>
          <label className="field">
            <span>Age <span className="required">*</span></span>
            <input
              inputMode="numeric"
              max="120"
              min="0"
              name="age"
              onChange={change}
              placeholder="e.g. 29"
              required
              type="number"
              value={values.age}
            />
          </label>
          <label className="field">
            <span>Salary <span className="required">*</span></span>
            <input
              inputMode="decimal"
              min="0"
              name="salary"
              onChange={change}
              placeholder="e.g. 72000"
              required
              step="0.01"
              type="number"
              value={values.salary}
            />
          </label>
          <label className="field field-wide">
            <span>Email address <span className="required">*</span></span>
            <input
              autoComplete="email"
              maxLength={254}
              name="email"
              onChange={change}
              placeholder="name@company.com"
              required
              type="email"
              value={values.email}
            />
          </label>
          {(validationError || error) && (
            <p className="form-error field-wide" role="alert">
              <Icon name="alert" />
              {validationError || error}
            </p>
          )}
          <div className="dialog-actions field-wide">
            <button className="button button-quiet" disabled={saving} onClick={onClose} type="button">
              Cancel
            </button>
            <button className="button button-primary" disabled={saving} type="submit">
              {saving ? <><span className="button-spinner" /> Saving…</> : employee ? "Save changes" : "Add employee"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function DeleteDialog({ employee, deleting, error, onCancel, onConfirm }) {
  return (
    <div className="modal-scrim">
      <section
        aria-labelledby="delete-title"
        aria-modal="true"
        className="dialog delete-dialog"
        role="alertdialog"
      >
        <div className="delete-icon"><Icon name="trash" /></div>
        <h2 id="delete-title">Remove this employee?</h2>
        <p>
          <strong>{employee.name}</strong> will be removed from the directory. This action
          can’t be undone.
        </p>
        {error && <p className="form-error" role="alert"><Icon name="alert" />{error}</p>}
        <div className="dialog-actions">
          <button className="button button-quiet" disabled={deleting} onClick={onCancel} type="button">
            Keep employee
          </button>
          <button className="button button-danger" disabled={deleting} onClick={onConfirm} type="button">
            {deleting ? <><span className="button-spinner" /> Removing…</> : "Remove"}
          </button>
        </div>
      </section>
    </div>
  );
}

function Icon({ name }) {
  const common = {
    "aria-hidden": true,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };
  const paths = {
    alert: <><circle cx="12" cy="12" r="9" /><path d="M12 8v4m0 4h.01" /></>,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    refresh: <><path d="M20 7v5h-5" /><path d="M4.6 9a8 8 0 0 1 13.2-3L20 12M4 17v-5h5" /><path d="M19.4 15a8 8 0 0 1-13.2 3L4 12" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6" /><path d="M10 11v5m4-5v5" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11 0v2h4v-2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [activeEmployee, setActiveEmployee] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState("");

  const loadEmployees = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setLoadError("");
    try {
      setEmployees(await getEmployees());
    } catch (error) {
      setLoadError(error.message || "Unable to load employees.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeoutId = window.setTimeout(() => setNotice(""), 3800);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  const filteredEmployees = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return employees;
    return employees.filter((employee) =>
      [employee.name, employee.email, employee.id]
        .some((value) => String(value ?? "").toLowerCase().includes(search)),
    );
  }, [employees, query]);

  const averageSalary = employees.length
    ? employees.reduce((total, employee) => total + (Number(employee.salary) || 0), 0) / employees.length
    : 0;

  function openCreate() {
    setActiveEmployee(null);
    setFormError("");
    setFormOpen(true);
  }

  function openEdit(employee) {
    setActiveEmployee(employee);
    setFormError("");
    setFormOpen(true);
  }

  async function saveEmployee(values) {
    setSaving(true);
    setFormError("");
    try {
      if (activeEmployee) {
        await updateEmployee(activeEmployee.id, values);
      } else {
        await createEmployee(values);
      }
      setFormOpen(false);
      await loadEmployees(false);
      setNotice(activeEmployee ? "Employee details updated." : "Employee added to the directory.");
    } catch (error) {
      setFormError(error.message || "Could not save this employee.");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await removeEmployee(pendingDelete.id);
      const deletedName = pendingDelete.name;
      setPendingDelete(null);
      await loadEmployees(false);
      setNotice(`${deletedName} was removed from the directory.`);
    } catch (error) {
      setDeleteError(error.message || "Could not remove this employee.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a aria-label="People Desk home" className="brand" href="/">
          <span className="brand-mark"><Icon name="users" /></span>
          <span className="brand-name">people<span>desk</span></span>
        </a>
        <div className="topbar-right">
          <span className="workspace-label">TEAM WORKSPACE</span>
          <span aria-label="Workspace profile" className="profile-avatar">PD</span>
        </div>
      </header>

      <main className="main-content">
        <div className="page-intro">
          <div>
            <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" /><strong>Employees</strong></div>
            <p className="eyebrow page-eyebrow">YOUR PEOPLE, AT A GLANCE</p>
            <h1>Employee directory</h1>
            <p className="page-description">Manage your team’s details in one organized place.</p>
          </div>
          <button className="button button-primary add-button" onClick={openCreate} type="button">
            <Icon name="plus" /> Add employee
          </button>
        </div>

        <section aria-label="Employee overview" className="summary-grid">
          <article className="summary-card">
            <div className="summary-icon summary-icon-violet"><Icon name="users" /></div>
            <div>
              <p className="summary-label">Team members</p>
              <p className="summary-value">{loading ? "—" : employees.length}</p>
              <p className="summary-note">In your directory</p>
            </div>
          </article>
          <article className="summary-card">
            <div className="summary-icon summary-icon-blue"><Icon name="briefcase" /></div>
            <div>
              <p className="summary-label">Average salary</p>
              <p className="summary-value">{loading ? "—" : formatNumber(averageSalary)}</p>
              <p className="summary-note">Across all employees</p>
            </div>
          </article>
          <article className="summary-card summary-card-tip">
            <div className="tip-indicator"><span /></div>
            <div>
              <p className="summary-label">Directory status</p>
              <p className="status-value"><span className="status-dot" /> Up to date</p>
              <p className="summary-note">Your team information, together</p>
            </div>
            <div aria-hidden="true" className="tip-orbit orbit-one" />
            <div aria-hidden="true" className="tip-orbit orbit-two" />
          </article>
        </section>

        <section aria-labelledby="directory-title" className="directory-panel">
          <div className="panel-heading">
            <div>
              <div className="panel-title-row">
                <h2 id="directory-title">All employees</h2>
                <span className="count-pill">{loading ? "…" : employees.length}</span>
              </div>
              <p className="panel-subtitle">A complete list of everyone on your team.</p>
            </div>
            <div className="panel-tools">
              <label className="search-box">
                <Icon name="search" />
                <input
                  aria-label="Search employees"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search name or email"
                  type="search"
                  value={query}
                />
                {query && (
                  <button aria-label="Clear search" className="clear-search" onClick={() => setQuery("")} type="button">
                    <Icon name="close" />
                  </button>
                )}
              </label>
              <button
                aria-label="Refresh employees"
                className="icon-button refresh-button"
                disabled={loading}
                onClick={() => loadEmployees()}
                title="Refresh"
                type="button"
              >
                <Icon name="refresh" />
              </button>
            </div>
          </div>

          {loadError ? (
            <div className="state-container error-state" role="alert">
              <div className="state-icon state-icon-error"><Icon name="alert" /></div>
              <h3>We couldn’t load the directory</h3>
              <p>{loadError}</p>
              <button className="button button-quiet" onClick={() => loadEmployees()} type="button">
                <Icon name="refresh" /> Try again
              </button>
            </div>
          ) : loading ? (
            <div aria-label="Loading employees" className="state-container loading-state" role="status">
              <span className="loader" />
              <h3>Loading your team</h3>
              <p>Getting the latest employee details…</p>
            </div>
          ) : employees.length === 0 ? (
            <div className="state-container empty-state">
              <div className="state-icon"><Icon name="users" /></div>
              <h3>Your directory is ready</h3>
              <p>Add your first employee to start building your team directory.</p>
              <button className="button button-primary" onClick={openCreate} type="button">
                <Icon name="plus" /> Add first employee
              </button>
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="state-container empty-state search-empty">
              <div className="state-icon"><Icon name="search" /></div>
              <h3>No matching employees</h3>
              <p>Try a different name, email, or employee ID.</p>
              <button className="button button-quiet" onClick={() => setQuery("")} type="button">
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="table-scroll">
                <table className="employee-table">
                  <thead>
                    <tr>
                      <th scope="col">Employee</th>
                      <th scope="col">Email address</th>
                      <th scope="col">Age</th>
                      <th scope="col">Salary</th>
                      <th scope="col"><span className="visually-hidden">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((employee, index) => (
                      <tr key={employee.id ?? `${employee.email}-${index}`}>
                        <td data-label="Employee">
                          <div className="employee-cell">
                            <span className={`employee-avatar avatar-${index % 5}`}>{initials(employee.name) || "?"}</span>
                            <span className="employee-meta">
                              <strong>{employee.name || "Unnamed employee"}</strong>
                              <span>Employee ID · {employee.id ?? "—"}</span>
                            </span>
                          </div>
                        </td>
                        <td data-label="Email address">
                          <a className="email-link" href={`mailto:${employee.email}`}>
                            <Icon name="mail" /> {employee.email || "—"}
                          </a>
                        </td>
                        <td data-label="Age"><span className="table-value">{formatNumber(employee.age)}</span></td>
                        <td data-label="Salary"><span className="table-value salary-value">{formatNumber(employee.salary)}</span></td>
                        <td className="actions-cell" data-label="Actions">
                          <div className="row-actions">
                            <button
                              aria-label={`Edit ${employee.name}`}
                              className="icon-button row-action"
                              onClick={() => openEdit(employee)}
                              title="Edit employee"
                              type="button"
                            >
                              <Icon name="edit" />
                            </button>
                            <button
                              aria-label={`Remove ${employee.name}`}
                              className="icon-button row-action row-action-danger"
                              onClick={() => {
                                setDeleteError("");
                                setPendingDelete(employee);
                              }}
                              title="Remove employee"
                              type="button"
                            >
                              <Icon name="trash" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="table-footer">
                <span>Showing <strong>{filteredEmployees.length}</strong> of <strong>{employees.length}</strong> employees</span>
                <span className="footer-note"><span className="footer-check">✓</span> Directory synced</span>
              </div>
            </>
          )}
        </section>

        <footer className="page-footer">
          <span>People Desk <span className="footer-dot">·</span> Employee management</span>
          <span>Made for teams that grow together <span aria-hidden="true">✦</span></span>
        </footer>
      </main>

      {notice && <div className="toast" role="status"><span className="toast-check">✓</span>{notice}</div>}
      {formOpen && (
        <EmployeeForm
          employee={activeEmployee}
          error={formError}
          onClose={() => {
            setFormOpen(false);
            setFormError("");
          }}
          onSubmit={saveEmployee}
          saving={saving}
        />
      )}
      {pendingDelete && (
        <DeleteDialog
          deleting={deleting}
          employee={pendingDelete}
          error={deleteError}
          onCancel={() => {
            setPendingDelete(null);
            setDeleteError("");
          }}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
