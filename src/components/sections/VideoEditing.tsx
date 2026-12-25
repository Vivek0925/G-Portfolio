"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import RevealText from "@/components/ui/RevealText";
import { videoWork } from "@/data/projects";
import type { Project } from "@/data/projects";

function VideoWorkCard({ work, index }: { work: Project; index: number }) {
  const isVideo = work.image.endsWith(".mp4");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoAspectRatio, setVideoAspectRatio] = useState<number | null>(null);

  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      animate="rest"
      onMouseEnter={() => {
        if (isVideo) void videoRef.current?.play();
      }}
      onMouseLeave={() => videoRef.current?.pause()}
      className={`group relative overflow-hidden rounded-sm bg-ink/5 ${
        index === 1
          ? "col-span-2 aspect-[16/9] md:col-span-2 md:aspect-[4/3]"
          : "aspect-[3/4]"
      }`}
      style={
        isVideo && videoAspectRatio
          ? { aspectRatio: videoAspectRatio }
          : undefined
      }
    >
      {isVideo ? (
        <video
          ref={videoRef}
          src={work.image}
          aria-label={work.title}
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            if (video.videoWidth && video.videoHeight) {
              setVideoAspectRatio(video.videoWidth / video.videoHeight);
            }
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Image
          src={work.image}
          alt={work.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-ink/30 transition-opacity group-hover:opacity-0" />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <span className="eyebrow text-paper drop-shadow">{work.tag}</span>
        <h3 className="font-display text-xl leading-none tracking-tightest text-paper drop-shadow">
          {work.title}
        </h3>
      </div>
    </motion.article>
  );
}

export default function VideoEditing() {
  return (
    <section id="videos" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
        <div>
          <span className="eyebrow text-forest">02 — Video Editing</span>
          <RevealText
            as="h2"
            className="font-display mt-3 text-[12vw] leading-[0.85] tracking-tightest md:text-[6vw]"
          >
            IN MOTION
          </RevealText>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {videoWork.map((work, index) => (
          <VideoWorkCard key={work.id} work={work} index={index} />
        ))}
      </div>
    </section>
  );
}
