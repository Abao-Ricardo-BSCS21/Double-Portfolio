"use client";

import ImageModal from "@/components/ui/ImageModal";
import SectionHeader from "@/components/ui/SectionHeader";
import { servicePhotos } from "@/lib/data/servicePhotos";
import Image from "next/image";
import { useState } from "react";

export default function ServiceProofSection() {
  const [modalImage, setModalImage] = useState<string | null>(null);

  return (
    <>
      <section className="service-proof-section">
        <div className="container">
          <SectionHeader
            label="Portfolio"
            title="Proof of Services"
            description="Real examples of my work and service delivery in computer repair and technical solutions"
          />
          <div className="service-proof-gallery">
            {servicePhotos.map((photo) => (
              <div key={photo} className="service-photo-item">
                <div className="service-photo-wrapper">
                  <Image
                    src={photo}
                    alt="Service Proof"
                    className="service-photo"
                    width={300}
                    height={300}
                    unoptimized
                  />
                  <div className="service-photo-overlay">
                    <button
                      type="button"
                      className="service-photo-view-btn"
                      onClick={() => setModalImage(photo)}
                    >
                      View Full Size
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageModal
        src={modalImage}
        alt="Service Proof"
        onClose={() => setModalImage(null)}
        modalClass="service-photo-modal"
        contentClass="service-photo-modal-content"
        closeClass="service-photo-close"
        imageClass="modal-service-photo-image"
      />
    </>
  );
}
