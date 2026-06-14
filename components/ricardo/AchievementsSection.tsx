"use client";

import ImageModal from "@/components/ui/ImageModal";
import SectionHeader from "@/components/ui/SectionHeader";
import { certificates } from "@/lib/data/certificates";
import Image from "next/image";
import { useState } from "react";

export default function AchievementsSection() {
  const [modalImage, setModalImage] = useState<string | null>(null);

  return (
    <>
      <section className="achievements-section">
        <div className="container">
          <SectionHeader
            label="Certifications"
            title="Achievements & Certifications"
            description="Professional certifications and achievements that demonstrate my expertise and commitment to excellence"
          />
          <div className="certificates-gallery">
            {certificates.map((cert) => (
              <div key={cert.image} className="certificate-item">
                <div className="certificate-image-wrapper">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    className="certificate-image"
                    width={400}
                    height={300}
                    unoptimized
                  />
                  <div className="certificate-overlay">
                    <button
                      type="button"
                      className="certificate-view-btn"
                      onClick={() => setModalImage(cert.image)}
                    >
                      View Full Size
                    </button>
                  </div>
                </div>
                <div className="certificate-info">
                  <h3>{cert.title}</h3>
                  <p>{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageModal
        src={modalImage}
        alt="Certificate"
        onClose={() => setModalImage(null)}
        modalClass="certificate-modal"
        contentClass="certificate-modal-content"
        closeClass="certificate-close"
        imageClass="modal-certificate-image"
      />
    </>
  );
}
