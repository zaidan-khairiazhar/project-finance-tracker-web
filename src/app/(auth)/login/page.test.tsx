import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LoginPage from "./page";

let query = "";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(query),
}));

describe("LoginPage", () => {
  beforeEach(() => {
    query = "";
  });

  it("menjelaskan sesi berakhir bila ?expired=1", () => {
    query = "expired=1";
    render(<LoginPage />);

    expect(screen.getByRole("status")).toHaveTextContent("Sesi berakhir karena tidak ada aktivitas, silakan masuk lagi.");
  });

  it("tidak menampilkan pesan pada kunjungan biasa", () => {
    render(<LoginPage />);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Masuk" })).toBeInTheDocument();
  });
});
