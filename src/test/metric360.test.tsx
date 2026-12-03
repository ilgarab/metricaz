import { describe, it, expect, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@/i18n";
import Navbar from "@/components/Navbar";
import Metric360Banner from "@/components/Metric360Banner";
import { ThemeProvider } from "@/hooks/useTheme";
import { METRIC360_URL } from "@/data/mockData";

// jsdom has no IntersectionObserver, which framer-motion's whileInView needs.
beforeAll(() => {
  if (!("IntersectionObserver" in globalThis)) {
    (globalThis as Record<string, unknown>).IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe("Metric360 platform link", () => {
  it("points at the Metric360 subdomain", () => {
    expect(METRIC360_URL).toBe("https://metric360.metric.az/");
  });

  it("is offered in the top navigation as a new-tab link", () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Navbar />
        </ThemeProvider>
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /Metric360/i });
    expect(link).toHaveAttribute("href", METRIC360_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("is offered by the platform banner with a new-tab link", () => {
    render(<Metric360Banner />);

    const link = screen.getByRole("link", { name: /Metric360/i });
    expect(link).toHaveAttribute("href", METRIC360_URL);
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("lists every module of the platform, including Task Management and İş axını", () => {
    render(<Metric360Banner />);

    for (const m of [
      "Biznes analitikası",
      "Ağıllı bildirişlər",
      "Süni intellekt",
      "Fraud nəzarəti",
      "Task Management",
      "İş axını",
    ]) {
      expect(screen.getByText(m)).toBeInTheDocument();
    }
  });
});
