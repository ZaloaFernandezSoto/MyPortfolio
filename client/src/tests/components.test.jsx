// Unit tests for components and pages (Vitest + React Testing Library).
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import AuthForm from "../pages/AuthForm.jsx";
import { useAuth } from "../auth.jsx";

vi.mock("../auth.jsx", () => ({ useAuth: vi.fn() }));
vi.mock("../api.js", () => ({ api: vi.fn(() => Promise.resolve([{ _id: "1", title: "Test project" }])) }));
afterEach(cleanup);

const show = (element, auth) => {
  useAuth.mockReturnValue(auth);
  render(<MemoryRouter>{element}</MemoryRouter>);
};
const crud = <Crud resource="projects" heading="Projects" fields={["title"]} />;

describe("Crud", () => {
  it("lets an admin create, edit and delete", async () => {
    show(crud, { isAdmin: true });
    expect(await screen.findByText("Test project")).toBeTruthy();
    expect(screen.getByText("Edit")).toBeTruthy();
    expect(screen.getByText("Add record")).toBeTruthy();
  });
  it("is read only for a normal user", async () => {
    show(crud, { isAdmin: false });
    expect(await screen.findByText("Test project")).toBeTruthy();
    expect(screen.queryByText("Edit")).toBeNull();
  });
});

describe("AuthForm", () => {
  it("asks for a name only when signing up", () => {
    show(<AuthForm isSignup />, {});
    expect(screen.getByLabelText("Name")).toBeTruthy();
    cleanup();
    show(<AuthForm />, {});
    expect(screen.queryByLabelText("Name")).toBeNull();
  });
});
