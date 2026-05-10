export default function FooterCredit() {
  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="relative rounded-2xl p-[1.5px]"
        style={{ background: 'linear-gradient(135deg,#f97316,#ef4444,#8b5cf6,#3b82f6)' }}>
        <div className="rounded-2xl bg-white px-7 py-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-5 blur-3xl"
            style={{ background: 'radial-gradient(circle,#f97316,transparent)' }} />
          <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl border-2 border-orange-200 flex-shrink-0"
              style={{ background: 'linear-gradient(135deg,#f97316,#ef4444)' }}>
              👨‍💻
            </div>
            <div className="flex-1 text-center sm:text-left">
              <p className="text-orange-500 text-xs font-bold tracking-widest uppercase mb-1">Built by</p>
              <h3 className="text-slate-900 text-lg font-bold mb-1.5">Piyush Ladukar</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Created KrishiDrishti to bring data transparency to Maharashtra's farmer crisis — combining AI, data science, and civic-tech to amplify distressed farmers' voices.
              </p>
              <div className="flex gap-3 justify-center sm:justify-start flex-wrap">
                <a href="https://github.com/PiyushLadukar" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all hover:scale-105 bg-slate-900 text-white">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/piyushladukar" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all hover:scale-105 bg-blue-600 text-white">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <p className="text-slate-300 text-xs text-center mt-5 pt-4 border-t border-slate-100">
            KrishiDrishti v1.0 · Data: NCRB, NABARD, IMD · 2014–2023
          </p>
        </div>
      </div>
    </div>
  )
}
