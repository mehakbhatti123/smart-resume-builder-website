import React, { useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../Context/ResumeContext";
import { FaSave } from "react-icons/fa";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";    


const TemplateA = ({ data }) => (
  <div className="p-8 bg-white text-gray-900 max-w-3xl mx-auto shadow-lg rounded-lg" style={{ fontFamily: "Inter, system-ui" }}>
    <div className="flex items-start gap-6">
      <div className="w-24 h-24 mr-4 flex-shrink-0">
        {data.personal.photo ? (
          <img src={data.personal.photo} alt="profile" className={`${data.personal.photoShape === 'circle' ? 'rounded-full' : 'rounded-md'} w-24 h-24 object-cover`} />
        ) : (
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">No Photo</div>
        )}
      </div>

      <div className="flex-1">
        <h1 className="text-3xl font-bold">{data.personal.fullName || "Your Name"}</h1>
        <div className="text-sm text-gray-500 mt-1">{data.personal.email} • {data.personal.phone} • {data.personal.location}</div>
      </div>

      <div className="w-48 text-right">
        <div className="text-sm text-indigo-700 font-semibold">Skills</div>
        <div className="text-sm text-gray-700 mt-2">{data.skills && data.skills.join(" • ")}</div>
      </div>
    </div>

    {data.summary && (
      <div className="mt-6">
        <h3 className="font-semibold text-indigo-700">Summary</h3>
        <p className="text-sm text-gray-700 mt-2">{data.summary}</p>
      </div>
    )}

    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h4 className="font-semibold">Experience</h4>
        <div className="mt-3 space-y-3 text-sm text-gray-700">
          {data.experience.map((e, i) => (
            <div key={i}>
              <div className="font-semibold">{e.title} — <span className="text-gray-500">{e.company}</span></div>
              <div className="text-xs text-gray-500">{e.start} - {e.end}</div>
              <div className="mt-1">{e.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Education</h4>
        <div className="mt-3 text-sm text-gray-700 space-y-3">
          {data.education.map((e, i) => (
            <div key={i}>
              <div className="font-semibold">{e.degree}</div>
              <div className="text-xs text-gray-500">{e.school} • {e.start} - {e.end}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const TemplateB = ({ data }) => (
  <div className="p-6 bg-white text-gray-900 max-w-3xl mx-auto shadow rounded-lg" style={{ fontFamily: "Georgia, serif" }}>
    <div className="flex items-start gap-6">
      <div className="w-32 text-center bg-indigo-600 text-white rounded-lg p-3 flex flex-col items-center" style={{ overflow: 'visible' }}>
        {data.personal.photo ? (
          <img src={data.personal.photo} alt="profile" className={`${data.personal.photoShape === 'circle' ? 'rounded-full' : 'rounded-md'} w-20 h-20 object-cover block mx-auto`} />
        ) : (
          <div className="text-lg font-bold">{(data.personal.fullName || "Your Name").split(" ").map(n => n[0]).slice(0,2).join("")}</div>
        )}
        <div className="text-xs mt-2">{data.personal.location}</div>
      </div>

      <div className="flex-1">
        <h1 className="text-2xl font-bold text-indigo-700">{data.personal.fullName || "Your Name"}</h1>
        <div className="text-sm text-gray-600">{data.personal.email} • {data.personal.linkedin}</div>

        {data.summary && (
          <div className="mt-4">
            <h4 className="font-semibold">Profile</h4>
            <p className="text-sm text-gray-700 mt-2">{data.summary}</p>
          </div>
        )}

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold">Experience</h4>
            <div className="mt-2 text-sm text-gray-700 space-y-2">
              {data.experience.map((e, i) => (
                <div key={i}>
                  <div className="font-semibold">{e.title}</div>
                  <div className="text-xs text-gray-500">{e.company} • {e.start} - {e.end}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Education</h4>
            <div className="mt-2 text-sm text-gray-700 space-y-2">
              {data.education.map((e, i) => (
                <div key={i}>
                  <div className="font-semibold">{e.degree}</div>
                  <div className="text-xs text-gray-500">{e.school} • {e.start} - {e.end}</div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <h4 className="font-semibold">Skills</h4>
              <div className="text-sm text-gray-700">{data.skills?.join(", ")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const TemplateC = ({ data }) => (
  <div className="p-8 bg-white text-gray-900 max-w-3xl mx-auto shadow-lg rounded-lg" style={{ fontFamily: "Inter, system-ui" }}>
    <div className="bg-gradient-to-r from-indigo-500 to-pink-500 p-4 rounded-lg text-white text-center mb-6 relative">
      <h1 className="text-2xl font-extrabold">{data.personal.fullName || "Your Name"}</h1>
      <div className="text-sm">{data.personal.email} • {data.personal.phone}</div>
      {data.personal.photo && (
        <img src={data.personal.photo} alt="profile" className={`absolute top-2 right-2 ${data.personal.photoShape === 'circle' ? 'rounded-full' : 'rounded-md'} w-16 h-16 object-cover border-2 border-white`} />
      )}
    </div>

    {data.summary && (
      <div className="mb-4">
        <h3 className="uppercase text-xs text-gray-500">Summary</h3>
        <p className="text-sm text-gray-700">{data.summary}</p>
      </div>
    )}

    <div className="grid grid-cols-1 gap-4">
      <div>
        <h4 className="font-semibold">Experience</h4>
        <div className="text-sm text-gray-700 space-y-2 mt-2">
          {data.experience.map((e, i) => (
            <div key={i}>
              <div className="font-semibold">{e.title} — {e.company}</div>
              <div className="text-xs text-gray-500">{e.start} - {e.end}</div>
              <div className="text-sm">{e.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Education</h4>
        <div className="mt-2 text-sm text-gray-700">
          {data.education.map((e, i) => (
            <div key={i}>
              <div className="font-semibold">{e.degree} — {e.school}</div>
              <div className="text-xs text-gray-500">{e.start} - {e.end}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Skills</h4>
        <div className="mt-2 text-sm text-gray-700">{data.skills?.join(", ")}</div>
      </div>
    </div>
  </div>
);

const TemplateD = ({ data }) => (
  <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden" style={{ fontFamily: "Inter, system-ui" }}>
    <div className="flex">
      {/* Left sidebar */}
      <div className="w-36 bg-indigo-600 text-white p-4 flex flex-col items-center gap-3">
        {data.personal.photo ? (
          <img src={data.personal.photo} alt="profile" className={`${data.personal.photoShape === 'circle' ? 'rounded-full' : 'rounded-md'} w-16 h-16 object-cover`} />
        ) : (
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">{(data.personal.fullName || "").split(" ").map(n => n[0]).slice(0,2).join("")}</div>
        )}
        <div className="text-center text-sm font-semibold">{data.personal.fullName || "Your Name"}</div>
        <div className="text-xs text-white/80 text-center">{data.personal.title || data.personal.linkedin}</div>
      </div>

      {/* Right content */}
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold">{data.personal.fullName || "Your Name"}</h1>
            <div className="text-sm text-gray-500">{data.personal.email} • {data.personal.phone} • {data.personal.location}</div>
          </div>
          
        </div>

        {data.summary && <p className="mt-4 text-sm text-gray-700">{data.summary}</p>}

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-indigo-700">Experience</h4>
            <div className="mt-3 space-y-3 text-sm text-gray-700">
              {data.experience.map((e, i) => (
                <div key={i}>
                  <div className="font-semibold">{e.title}</div>
                  <div className="text-xs text-gray-500">{e.company} • {e.start} - {e.end}</div>
                  {e.description && <div className="mt-1">{e.description}</div>}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-indigo-700">Education & Skills</h4>
            <div className="mt-3 text-sm text-gray-700 space-y-3">
              <div><strong>Skills:</strong> <span className="text-sm">{data.skills?.join(", ")}</span></div>
              {data.education.map((e, i) => (
                <div key={i}>
                  <div className="font-semibold">{e.degree}</div>
                  <div className="text-xs text-gray-500">{e.school} • {e.start} - {e.end}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Error boundary to prevent a blank app when a template throws
class TemplateErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err, info) {
    console.error("Template render error:", err, info);
  }
  render() {
    if (this.state.hasError) {
      return <div className="p-6 bg-red-50 text-red-700 rounded">Failed to render template. Try another template or check your resume data.</div>;
    }
    return this.props.children;
  }
}

export { TemplateA, TemplateB, TemplateC, TemplateD, TemplateErrorBoundary };

export default function Builder() {
  const { id } = useParams();
  const { resumeData, saveResume } = useResume();
  const navigate = useNavigate();
  const ref = useRef();
  const [isExporting, setIsExporting] = useState(false);


  const renderTemplate = () => {
    if (id === "modern") return <TemplateA data={resumeData} />;
    if (id === "classic") return <TemplateB data={resumeData} />;
    if (id === "minimal") return <TemplateD data={resumeData} />;
    return <TemplateC data={resumeData} />;
  };

  // Replace unsupported color functions (oklch) and gradients with safe fallbacks before html2canvas
  const sanitizeForHtml2Canvas = (root) => {
    const modified = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let node = walker.nextNode();

    const okRegex = /oklch\(/i;
    // small mapping for commonly used Tailwind accents in this app
    const colorMap = {
      indigo: '#6366F1',
      pink: '#EC4899',
      amber: '#F59E0B',
      sky: '#38BDF8',
      white: '#ffffff',
      gray: '#6B7280',
      slate: '#64748B'
    };

    while (node) {
      try {
        const cs = window.getComputedStyle(node);
        // Only check for oklch if relevant properties exist
        const hasOk = (cs.backgroundColor && okRegex.test(cs.backgroundColor)) || 
                      (cs.color && okRegex.test(cs.color)) || 
                      (cs.backgroundImage && okRegex.test(cs.backgroundImage)) || 
                      (cs.borderColor && okRegex.test(cs.borderColor)) ||
                      (cs.boxShadow && okRegex.test(cs.boxShadow));

        const isProfileImg = node.tagName === 'IMG' && node.getAttribute('alt') === 'profile';
        const isAbsolute = cs.position === 'absolute';

        if (hasOk || (isProfileImg && isAbsolute)) {
          const prev = {
            backgroundImage: node.style.backgroundImage,
            backgroundColor: node.style.backgroundColor,
            color: node.style.color,
            borderColor: node.style.borderColor,
            boxShadow: node.style.boxShadow,
            overflow: node.style.overflow,
            position: node.style.position,
            top: node.style.top,
            right: node.style.right,
            left: node.style.left,
            transform: node.style.transform,
          };

          // determine fallback color based on class names first (more reliable than parsing computed oklch)
          let fallback = '#ffffff';
          const cls = node.className || '';
          if (/indigo/i.test(cls)) fallback = colorMap.indigo;
          else if (/pink/i.test(cls)) fallback = colorMap.pink;
          else if (/amber/i.test(cls)) fallback = colorMap.amber;
          else if (/sky/i.test(cls)) fallback = colorMap.sky;
          else if (/gray/i.test(cls)) fallback = colorMap.gray;
          else if (/slate/i.test(cls)) fallback = colorMap.slate;
          else if (cs.backgroundColor && !okRegex.test(cs.backgroundColor) && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') fallback = cs.backgroundColor;

          // Apply fallbacks
          if (cs.backgroundImage && cs.backgroundImage.includes('gradient')) {
             node.style.backgroundImage = 'none';
             node.style.backgroundColor = fallback;
          }

          if (cs.backgroundColor && okRegex.test(cs.backgroundColor)) {
            node.style.backgroundColor = fallback;
          }

          if (cs.color && okRegex.test(cs.color)) {
            node.style.color = '#111827'; // default to dark gray text if color is weird
          }
          
          if (cs.borderColor && okRegex.test(cs.borderColor)) {
             node.style.borderColor = '#E5E7EB'; // default light gray border
          }

          if (cs.boxShadow && okRegex.test(cs.boxShadow)) {
            node.style.boxShadow = 'none'; // remove complex shadows
          }

          if (cs.overflow === 'hidden') {
            node.style.overflow = 'visible';
          }

          // Fix absolute positioned profile image for export (TemplateC header)
          if (isProfileImg && isAbsolute) {
            node.style.position = 'static';
            node.style.top = '';
            node.style.right = '';
            node.style.left = '';
            node.style.transform = 'none';
            // keep it visually right-aligned
            try {
              const parent = node.parentElement;
              if (parent) {
                parent.style.display = 'flex';
                parent.style.justifyContent = 'space-between';
                parent.style.alignItems = 'center';
              }
            } catch {}
          }

          modified.push({ node, prev });
        }
      } catch (e) {
        // ignore and continue
        console.warn('sanitizeForHtml2Canvas error for node', node, e);
      }
      node = walker.nextNode();
    }
    return modified;
  };

  const revertSanitized = (modified) => {
    (modified || []).forEach(({ node, prev }) => {
      try {
        node.style.backgroundImage = prev.backgroundImage || '';
        node.style.backgroundColor = prev.backgroundColor || '';
        node.style.color = prev.color || '';
        node.style.borderColor = prev.borderColor || '';
        node.style.boxShadow = prev.boxShadow || '';
        node.style.overflow = prev.overflow || '';
      } catch (e) {
        console.warn('revertSanitized error', e);
      }
    });
  };

  const downloadPDF = async () => {
    const node = ref.current;
    if (!node) return;
    setIsExporting(true);
    const filename = `${(resumeData.personal.fullName || "resume").replace(/\s+/g, "_")}_${id}.pdf`;

    // PRIMARY: standard html2canvas -> jsPDF export
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const wrapper = document.createElement('div');
      wrapper.style.position = 'fixed';
      wrapper.style.left = '-10000px';
      wrapper.style.top = '-10000px';
      wrapper.style.width = '794px';
      wrapper.style.background = '#ffffff';
      wrapper.style.zIndex = '-1';
      const clone = node.cloneNode(true);
      clone.style.width = '794px';
      clone.style.maxWidth = '794px';
      clone.style.background = '#ffffff';
      clone.style.paddingBottom = '24px';
      clone.style.overflow = 'visible';
      wrapper.appendChild(clone);
      document.body.appendChild(wrapper);
      const imgs = Array.from(clone.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((res) => {
            img.onload = () => res();
            img.onerror = () => res();
          });
        })
      );
      const modified = sanitizeForHtml2Canvas(clone);
      const canvas = await html2canvas(clone, { scale: 2, useCORS: true, backgroundColor: "#ffffff", windowWidth: clone.scrollWidth, windowHeight: clone.scrollHeight });
      revertSanitized(modified);
      document.body.removeChild(wrapper);
      const imgData = canvas.toDataURL("image/png");

      // Create an A4 PDF and scale the canvas image to fit width-wise.
      // This handles long documents by splitting the canvas into multiple pages.
      try {
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const margin = 5; // mm

        const imgProps = pdf.getImageProperties(imgData);
        const imgWidth = pdfWidth - margin * 2;
        const imgHeight = (imgProps.height * (pdfWidth - margin * 2)) / imgProps.width;

        if (imgHeight <= (pdfHeight - margin * 2)) {
          // Single page
          pdf.addImage(imgData, 'PNG', margin, margin, imgWidth, imgHeight);
        } else {
          // Multi-page: slice the canvas
          const canvasWidth = canvas.width;
          const canvasHeight = canvas.height;
          const scale = imgWidth / canvasWidth; // px -> mm scale
          const pageHeightPx = Math.floor((pdfHeight - margin * 2) / scale);
          const overlapPx = 8; // small overlap to avoid cutting lines between pages

          let y = 0;
          const pageCanvas = document.createElement('canvas');
          pageCanvas.width = canvasWidth;
          while (y < canvasHeight) {
            const h = Math.min(pageHeightPx, canvasHeight - y);
            pageCanvas.height = h + overlapPx;
            const ctx = pageCanvas.getContext('2d');
            ctx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
            ctx.drawImage(canvas, 0, y, canvasWidth, h + overlapPx, 0, 0, pageCanvas.width, pageCanvas.height);
            const pageData = pageCanvas.toDataURL('image/png');
            const pageImgProps = pdf.getImageProperties(pageData);
            const pageImgHeight = (pageImgProps.height * (pdfWidth - margin * 2)) / pageImgProps.width;

            if (y > 0) pdf.addPage();
            pdf.addImage(pageData, 'PNG', margin, margin, pdfWidth - margin * 2, pageImgHeight);
            y += Math.max(h - overlapPx, 1);
          }
        }

        pdf.save(filename);
        setIsExporting(false);
        return;
      } catch (pdfErr) {
        console.error('jsPDF addImage/formatting failed:', pdfErr);
        throw pdfErr;
      }
    } catch (err) {
      console.error("Primary html2canvas export failed:", err);
    } finally {
      // ensure revert even on error
      try { revertSanitized([]); } catch(e){}
    }

    // SECONDARY: try with different html2canvas options (allowTaint)
    try {
      const canvas2 = await html2canvas(node, { scale: 1, allowTaint: true, useCORS: false, backgroundColor: "#ffffff" });
      const imgData2 = canvas2.toDataURL("image/png");
      const pdf2 = new jsPDF({ unit: "px", format: [canvas2.width, canvas2.height] });
      pdf2.addImage(imgData2, "PNG", 0, 0, canvas2.width, canvas2.height);
      pdf2.save(filename);
      setIsExporting(false);
      return;
    } catch (err2) {
      console.error("Secondary html2canvas export failed:", err2);
    }

    // FALLBACK: open print preview (user can choose "Save as PDF")
    try {
      // collect stylesheets and style tags to preserve layout
      const heads = Array.from(document.querySelectorAll('link[rel="stylesheet"], style')).map(n => n.outerHTML).join('');
      const html = `
        <div style="background:#fff;padding:20px;font-family:Inter, system-ui;">
          ${ref.current.innerHTML}
        </div>
      `;
      const w = window.open('', '_blank');
      if (!w) throw new Error('Popup blocked');
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${filename}</title>${heads}</head><body>${html}</body></html>`);
      w.document.close();
      w.focus();
      alert('Primary PDF export failed; opening print preview as a fallback — choose "Save as PDF" in the print dialog.');
      setTimeout(() => {
        try {
          w.print();
          // do NOT close immediately so user can cancel/continue
        } catch (e) {
          console.error('Print fallback failed:', e);
          alert('Export failed. See console for details.');
          w.close();
        } finally {
          setIsExporting(false);
        }
      }, 700);

      return;
    } catch (err3) {
      console.error('Print fallback failed:', err3);
      alert('Export failed. See console for details.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-10 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Template Preview — {id}</h2>
          <div className="flex gap-3">
            <button onClick={() => saveResume(id)} className="px-4 py-2 rounded bg-green-600 text-white flex items-center gap-2 hover:bg-green-700 transition">
              <FaSave /> Save
            </button>
            <button onClick={() => navigate('/resume-form')} className="px-4 py-2 rounded border">Edit Resume</button>
            <button onClick={downloadPDF} disabled={isExporting} className="px-4 py-2 rounded bg-indigo-600 text-white disabled:opacity-60">
              {isExporting ? 'Exporting...' : 'Download PDF'}
            </button>
          </div>
        </div>

        <div ref={ref} className="bg-white p-6 rounded shadow"><TemplateErrorBoundary>{renderTemplate()}</TemplateErrorBoundary></div>

        <div className="mt-6 text-sm text-gray-500">Tip: If the PDF looks off, try increasing the scale or testing different templates.</div>
      </div>
    </div>
  );
}
