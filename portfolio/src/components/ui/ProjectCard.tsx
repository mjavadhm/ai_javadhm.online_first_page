"use client";

import { motion } from "framer-motion";
import { PinnedRepo } from "@/lib/github";

export function ProjectCard({ repo, index }: { repo: PinnedRepo, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <a
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full p-6 text-left bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      >
        <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {repo.name}
        </h3>
        <p className="font-normal text-gray-700 dark:text-gray-400">
          {repo.description}
        </p>
        <div className="flex flex-wrap mt-4">
          {repo.languages.nodes.map((lang) => (
            <span
              key={lang.name}
              className="px-2 py-1 mb-2 mr-2 text-sm font-medium text-white rounded-full"
              style={{ backgroundColor: lang.color }}
            >
              {lang.name}
            </span>
          ))}
        </div>
      </a>
    </motion.div>
  );
}
