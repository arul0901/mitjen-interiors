import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { EDITORIAL_PROJECTS, type ProjectCategory } from "../data/editorialProjectsData";
import LightTableGallery, { type LightTableItem } from "../components/LightTableGallery";
import "../styles/ProjectsPortfolio.css";

type FilterKey = "all" | ProjectCategory;
type PortfolioImage = {
  key: string;
  category: ProjectCategory;
  image: string;
  projectId?: string;
};

const imageSeries = (folder: "Corporate" | "Commercial", count: number) =>
  Array.from({ length: count }, (_, index): PortfolioImage => ({
    key: `${folder}-${index + 1}`,
    category: folder,
    image: `/images/${folder}/${folder}${index + 1}.jpeg`,
  }));

const mitjenProjectCategory = (number: number): ProjectCategory => {
  if ([7, 9].includes(number)) return "Commercial";
  if ([22, 34].includes(number) || (number >= 49 && number <= 61)) return "Corporate";
  return "Residential";
};

const mitjenProjectImages: PortfolioImage[] = Array.from({ length: 61 }, (_, index) => {
  const number = index + 1;
  return {
    key: `mitjen-project-${number}`,
    category: mitjenProjectCategory(number),
    image: `/images/mitjen-projects/mitjen-${number}.webp`,
  };
});

const portfolioImages: PortfolioImage[] = [
  ...EDITORIAL_PROJECTS.map((project) => ({
    key: project.id,
    category: project.category,
    image: project.coverImage,
    projectId: project.id,
  })),
  ...imageSeries("Corporate", 7),
  ...imageSeries("Commercial", 6),
  ...mitjenProjectImages,
];

const categories: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All" },
  { key: "Residential", label: "Residential" },
  { key: "Corporate", label: "Corporate" },
  { key: "Commercial", label: "Commercial" },
];

export default function Projects() {
  const location = useLocation();
  const queryCategory = useMemo<FilterKey>(() => {
    const value = new URLSearchParams(location.search).get("category")?.toLowerCase();
    return categories.find((category) => category.key.toLowerCase() === value)?.key ?? "all";
  }, [location.search]);
  const [filter, setFilter] = useState<FilterKey>(queryCategory);

  useEffect(() => {
    setFilter(queryCategory);
  }, [queryCategory]);
  useEffect(() => {
    document.title = "Selected Works — Mitjen Interiors";
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const filteredImages = useMemo(
    () => portfolioImages.filter((item) => filter === "all" || item.category === filter),
    [filter],
  );

  return (
    <main className="aurel-projects-page">
      <header className="portfolio-gallery-header">
        <div className="portfolio-gallery-mark" aria-hidden="true"><span />MITJEN</div>
        <nav className="portfolio-filter" aria-label="Filter portfolio images">
          {categories.map(({ key, label }) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => {
              setFilter(key);
            }}>
              {label}
              <span>{String(portfolioImages.filter((item) => key === "all" || item.category === key).length).padStart(2, "0")}</span>
            </button>
          ))}
        </nav>
      </header>

      <LightTableGallery
        items={filteredImages.map((item): LightTableItem => ({
          id: item.key,
          url: item.image,
          title: `${item.category} Interior`,
          category: item.category,
          description: `${item.category} project photograph`,
        }))}
      />
    </main>
  );
}
