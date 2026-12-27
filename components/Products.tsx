import Image from "next/image";
import { ArrowUpRight, Download, Gamepad2 } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { projects, type Project } from "../data/projects";
import styles from "./Products.module.css";

function ProductCard({ item }: { item: Project }) {
  const { product, title, image, imageAlt, liveUrl, androidApk } = item;
  if (!product || !image) return null;
  const repository = item.repositoryLinks.GitHub;
  const action = liveUrl || product.release || androidApk;
  const label = liveUrl ? "Play Game" : action ? "Download" : "View Project";
  const Icon = liveUrl ? Gamepad2 : Download;
  return (
    <li className={styles.card} data-reveal="">
      <div className={styles.preview}>
        <Image
          src={image}
          alt={imageAlt || title}
          fill
          unoptimized
          className={product.frames ? styles.frames : undefined}
        />
      </div>
      <div className={styles.content}>
        <div>
          <p className={styles.category}>{product.category}</p>
          <h3>{title}</h3>
        </div>
        <p>{item.description}</p>
        <ul className={styles.stack} aria-label="Technologies">
          {item.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          <a
            aria-label={label + " — " + title}
            href={action || repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon aria-hidden />
            {label}
            <ArrowUpRight aria-hidden />
          </a>
          <a
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={title + " on GitHub"}
          >
            <FiGithub aria-hidden /> GitHub <ArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </li>
  );
}

export default function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className={styles.products}
    >
      <h2 id="products-title" className="numbered-heading" data-reveal="">
        Things I&apos;ve Shipped
      </h2>
      <p className={styles.subtitle}>
        Apps, tools and games built to be used, not just demonstrated.
      </p>
      <ul className={styles.shelf}>
        {projects
          .filter((p) => p.product)
          .map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
      </ul>
    </section>
  );
}
