"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectImage } from "@/components/project-image";
import { ExternalLink, Github, Lock, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { ProjectDetail } from "@/data/projects";
import type { Translations } from "@/i18n/translations";

interface ProjectsCarouselProps {
  projects: ProjectDetail[];
  t: Translations;
  locale: "es" | "en";
}

const AUTOPLAY_DELAY = 4500; // 4.5 segundos por slide

export function ProjectsCarousel({ projects, t, locale }: ProjectsCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressStartTime = useRef<number>(Date.now());
  const animationFrameId = useRef<number | null>(null);

  // Plugin Autoplay de Embla
  const autoplayPlugin = useRef(
    Autoplay({
      delay: AUTOPLAY_DELAY,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  // Actualizar índice activo y cantidad de páginas de scroll
  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
      progressStartTime.current = Date.now();
      setProgress(0);
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  // Barra de progreso animada fluida
  const updateProgress = useCallback(() => {
    if (!isPaused) {
      const elapsed = Date.now() - progressStartTime.current;
      const pct = Math.min((elapsed / AUTOPLAY_DELAY) * 100, 100);
      setProgress(pct);
    }
    animationFrameId.current = requestAnimationFrame(updateProgress);
  }, [isPaused]);

  useEffect(() => {
    animationFrameId.current = requestAnimationFrame(updateProgress);
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [updateProgress]);

  // Manejar pausa al hacer hover o clic en botón
  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    progressStartTime.current = Date.now() - (progress / 100) * AUTOPLAY_DELAY;
  };

  const togglePlayPause = () => {
    const autoplay = autoplayPlugin.current;
    if (!autoplay) return;

    if (isPaused) {
      autoplay.play();
      setIsPaused(false);
      progressStartTime.current = Date.now() - (progress / 100) * AUTOPLAY_DELAY;
    } else {
      autoplay.stop();
      setIsPaused(true);
    }
  };

  const scrollTo = (index: number) => {
    api?.scrollTo(index);
    progressStartTime.current = Date.now();
    setProgress(0);
  };

  const scrollPrev = () => {
    api?.scrollPrev();
    progressStartTime.current = Date.now();
    setProgress(0);
  };

  const scrollNext = () => {
    api?.scrollNext();
    progressStartTime.current = Date.now();
    setProgress(0);
  };

  return (
    <div
      className="w-full space-y-4"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Carrusel */}
      <Carousel
        setApi={setApi}
        plugins={[autoplayPlugin.current]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 md:-ml-6">
          {projects.map((project) => (
            <CarouselItem
              key={project.id}
              className="pl-4 md:pl-6 basis-[88%] sm:basis-[65%] md:basis-1/2 lg:basis-1/3"
            >
              <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 border-border/70 hover:border-primary/50 group bg-card/90">
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <ProjectImage
                    src={project.image}
                    alt={project.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.id === 6 && (
                    <div className="absolute top-2.5 right-2.5">
                      <Badge className="bg-sky-500/90 hover:bg-sky-500 text-white text-[10px] uppercase font-bold tracking-wider shadow">
                        Chrome MV3
                      </Badge>
                    </div>
                  )}
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3 text-sm">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="mt-auto space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs font-normal">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="secondary" className="text-[11px] font-normal">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-border/40">
                    <Button size="sm" asChild className="group/btn">
                      <a href={`/projects/${project.id}`}>
                        {t.projects.learnMore}
                        <ExternalLink className="w-3.5 h-3.5 ml-1.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </a>
                    </Button>

                    {project.githubUrl ? (
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub ${project.title}`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    ) : project.isConfidential ? (
                      <span
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-muted/70 text-muted-foreground border border-border/60 self-center"
                        title={
                          project.confidentialNotice ||
                          (locale === "es" ? "Proyecto confidencial" : "Confidential project")
                        }
                      >
                        <Lock className="w-3 h-3 text-amber-500" />
                        {t.projects.confidential}
                      </span>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Barra de progreso + controles interactivos del carrusel */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-muted/30 p-3 rounded-xl border border-border/50">
        {/* Barra de progreso y estado */}
        <div className="w-full sm:w-1/3 flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden relative">
            <div
              className={`h-full bg-primary rounded-full transition-all duration-75 ease-linear ${
                isPaused ? "opacity-60" : "opacity-100"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-mono text-muted-foreground shrink-0 flex items-center gap-1">
            {isPaused && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />}
            {current + 1} / {count || projects.length}
          </span>
        </div>

        {/* Indicadores / Dots */}
        <div className="flex items-center gap-1.5">
          {Array.from({ length: count || projects.length }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`transition-all duration-300 rounded-full ${
                current === idx
                  ? "w-6 h-2 bg-primary"
                  : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Ir al slide ${idx + 1}`}
              title={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Flechas grandes de navegación y botón de Play/Pause */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={togglePlayPause}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            title={isPaused ? (locale === "en" ? "Play autoplay" : "Reanudar autoplay") : (locale === "en" ? "Pause autoplay" : "Pausar autoplay")}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            className="h-8 w-8 rounded-full border-border/70 hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
            aria-label={locale === "en" ? "Previous project" : "Proyecto anterior"}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={scrollNext}
            className="h-8 w-8 rounded-full border-border/70 hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
            aria-label={locale === "en" ? "Next project" : "Proyecto siguiente"}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
