import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
// import Navigationbar from "./Navigationbar";
import SideMenu from "./SideMenu";
import MenuContent from "./MenuContent"


vi.mock("next/navigation", () => ({
  usePathname: () => "/teaching",
}));

describe("SideMenu", () => {
  it("zeigt alle Hauptbereiche", () => {
    render(<MenuContent />);
    expect(screen.getByText("Teaching")).toBeInTheDocument();
    expect(screen.getByText("Theses")).toBeInTheDocument();
    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.getByText("Research")).toBeInTheDocument();
  });

  it("verlinkt die Einträge auf die richtigen Seiten", () => {
    render(<MenuContent />);
    expect(screen.getByRole("link", { name: /teaching/i })).toHaveAttribute("href", "/teaching");
    expect(screen.getByRole("link", { name: /theses/i })).toHaveAttribute("href", "/theses");
    expect(screen.getByRole("link", { name: /admin/i })).toHaveAttribute("href", "/admin");
    expect(screen.getByRole("link", { name: /research/i })).toHaveAttribute("href", "/research");
  });

  it("markiert den aktuellen Bereich als aktiv", () => {
    render(<MenuContent />);
    expect(screen.getByRole("link", { name: /teaching/i })).toHaveClass("Mui-selected");
    expect(screen.getByRole("link", { name: /theses/i })).not.toHaveClass("Mui-selected");
  });

  it("zeigt das Uni-Logo an", () => {
    render(<SideMenu />);
    expect(screen.getByAltText("TU Darmstadt")).toBeInTheDocument();
  })
});