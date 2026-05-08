import { motion } from "motion/react";
import { Mail, Instagram, Linkedin, Download } from "lucide-react";

export function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1
            className="text-5xl md:text-7xl lg:text-8xl mb-8 m-0 italic"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.1, color: 'var(--color-burgundy)' }}
          >
            Trabajemos{' '}
            <span style={{ background: 'var(--color-sage)', padding: '0 8px' }}>juntos</span>
          </h1>
          <p
            className="text-base md:text-lg opacity-70 max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}
          >
            Disponible para{' '}
            <strong style={{ color: 'var(--color-terracotta)' }}>colaboraciones</strong>,
            encargos y proyectos creativos. Me encantaría escuchar tu visión.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-2xl mx-auto space-y-8 mb-16"
        >
          <a
            href="mailto:mayrachinni@gmail.com"
            className="group flex items-center justify-between p-8 border border-black/10 hover:border-black/30 hover:bg-[#f5f5f0] transition-all duration-300"
          >
            <div className="flex items-center gap-6">
              <Mail className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity" />
              <div>
                <p
                  className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-1"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  Email
                </p>
                <p
                  className="text-lg md:text-xl"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  mayrachinni@gmail.com
                </p>
              </div>
            </div>
            <span className="text-2xl opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">→</span>
          </a>

          <a
            href="https://instagram.com/mayrachinni"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-8 border border-black/10 hover:border-black/30 hover:bg-[#f5f5f0] transition-all duration-300"
          >
            <div className="flex items-center gap-6">
              <Instagram className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity" />
              <div>
                <p
                  className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-1"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  Instagram
                </p>
                <p
                  className="text-lg md:text-xl"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  @mayrachinni
                </p>
              </div>
            </div>
            <span className="text-2xl opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">→</span>
          </a>

          <a
            href="https://linkedin.com/in/mayrachinni"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-8 border border-black/10 hover:border-black/30 hover:bg-[#f5f5f0] transition-all duration-300"
          >
            <div className="flex items-center gap-6">
              <Linkedin className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity" />
              <div>
                <p
                  className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-1"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  LinkedIn
                </p>
                <p
                  className="text-lg md:text-xl"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  Mayra Chinni
                </p>
              </div>
            </div>
            <span className="text-2xl opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">→</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center"
        >
          <a
            href="/CV_Mayra_Chinni.pdf"
            download="CV_Mayra_Chinni.pdf"
            className="inline-flex items-center gap-4 px-12 py-5 border border-black/20 hover:bg-black hover:text-white transition-all duration-300 group"
          >
            <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
            <span
              className="text-[11px] tracking-[0.3em] uppercase"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
            >
              Descargar CV
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-24 pt-12 border-t border-black/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <p
                className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-3"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Location
              </p>
              <p
                className="text-base opacity-70"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Buenos Aires, Argentina
              </p>
            </div>
            <div>
              <p
                className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-3"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Availability
              </p>
              <p
                className="text-base opacity-70"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Open for Projects
              </p>
            </div>
            <div>
              <p
                className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-3"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Response Time
              </p>
              <p
                className="text-base opacity-70"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Within 48 hours
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-24 text-center"
        >
          <p
            className="text-2xl md:text-3xl italic opacity-80 max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.6 }}
          >
            "Todo proyecto comienza con una{' '}
            <span style={{ background: 'var(--color-sage)', fontStyle: 'normal', fontWeight: 700, padding: '0 4px' }}>conversación</span>
            —creemos algo atemporal juntos."
          </p>
        </motion.div>
      </div>
    </div>

  );
}
