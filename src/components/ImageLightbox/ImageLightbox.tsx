"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/Button/Button";

export type ImageLightboxProps = {
  /** Image with its real size; a static import fits. */
  image: { src: string; width: number; height: number; unoptimized?: boolean };
  /** Text alternative; also names the trigger button and the dialog. */
  alt: string;
  /** `sizes` of the inline image; the full screen view always uses `100vw`. */
  sizes?: string;
};

/**
 * An image that opens full screen on click. Built on the native modal `<dialog>`:
 * the page behind is inert, Escape closes it and focus returns to the image.
 */
export function ImageLightbox({ image, alt, sizes }: ImageLightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label={alt ? `View full screen: ${alt}` : "View full screen"}
        className="block w-full cursor-zoom-in rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:opacity-80"
      >
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          unoptimized={image.unoptimized}
          sizes={sizes}
          className="h-auto w-full rounded-card"
        />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt || "Image"}
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-canvas px-4 pb-4"
      >
        {/* Stays at the top while a tall image is scrolled. */}
        <div className="sticky top-0 flex justify-end py-4">
          <span className="rounded-control bg-canvas">
            <Button variant="secondary" onClick={() => dialog.current?.close()}>
              Close
            </Button>
          </span>
        </div>
        {/* Loaded only when opened: this is the large file. */}
        {open ? (
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={alt}
            unoptimized={image.unoptimized}
            sizes="100vw"
            className="mx-auto h-auto max-w-full"
          />
        ) : null}
      </dialog>
    </>
  );
}
