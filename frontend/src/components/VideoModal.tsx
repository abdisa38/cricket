import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { driveUrl, type Project } from "../data/projects";

export default function VideoModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={project.title}
      className="modal video-modal"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button className="modal-close" onClick={onClose} aria-label="Close video">
        <Icon name="close" />
      </button>
      <div className={`modal-video-wrap ${project.category === "Short form" ? "is-portrait" : ""}`}>
        {videoError ? (
          <div className="video-error">
            <Icon name="film" />
            <h3>This preview couldn’t load.</h3>
            <p>Try again or open the original video in Google Drive below.</p>
            <button
              className="button button-lime"
              onClick={() => {
                setVideoError(false);
                setIsLoading(true);
                setRetryCount((count) => count + 1);
              }}
            >
              Try again <Icon name="arrow" />
            </button>
          </div>
        ) : (
          <>
            {isLoading && (
              <div className="drive-loading" role="status">
                <span className="loading-ring" />
                Loading Google Drive preview…
              </div>
            )}
            <iframe
              key={retryCount}
              src={`https://drive.google.com/file/d/${project.id}/preview`}
              title={`${project.title} — Google Drive video player`}
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setVideoError(true);
                setIsLoading(false);
              }}
            />
          </>
        )}
      </div>
      <div className="video-caption">
        <div>
          <span className="eyebrow">
            {project.category.toUpperCase()} / SELECTED WORK
            {project.duration ? ` / ${project.duration}` : ""}
          </span>
          <h3>{project.title}</h3>
        </div>
        <a
          className="drive-original"
          href={driveUrl(project.id)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Drive <Icon name="diagonal" />
        </a>
      </div>
      <p className="video-overview">{project.overview}</p>
      <p className="drive-note">
        If the player asks for permission or doesn’t load, open the original video in Google Drive.
      </p>
    </dialog>
  );
}
