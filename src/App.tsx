import React, { useState } from 'react'
import { ArrowUpRight, Download, Mail, Phone, MapPin, Check, Copy } from 'lucide-react'

export const App: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('sahilagarwal1691@gmail.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#c4c8d0] py-16 sm:py-24 px-5 sm:px-8">
      <main className="max-w-3xl mx-auto space-y-16">
        
        {/* Header / Intro */}
        <header className="space-y-4 pb-8 border-b border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Sahil Agarwal
              </h1>
              <p className="text-sm text-zinc-400 mt-1">
                AI &amp; Machine Learning undergrad at Vellore Institute of Technology (VIT-AP)
              </p>
            </div>
            
            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors self-start sm:self-auto shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume (PDF)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400 pt-1">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              Amaravati, India
            </span>
            <a
              href="mailto:sahilagarwal1691@gmail.com"
              className="hover-link text-zinc-300"
            >
              sahilagarwal1691@gmail.com
            </a>
            <a
              href="https://github.com/Sahil2518"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-link text-zinc-300 inline-flex items-center gap-0.5"
            >
              GitHub <ArrowUpRight className="w-3 h-3 text-zinc-500" />
            </a>
            <a
              href="https://linkedin.com/in/sahil-agarwal-733347273"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-link text-zinc-300 inline-flex items-center gap-0.5"
            >
              LinkedIn <ArrowUpRight className="w-3 h-3 text-zinc-500" />
            </a>
          </div>
        </header>

        {/* About */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
            About
          </h2>
          <div className="text-sm text-zinc-300 leading-relaxed space-y-3 font-normal">
            <p>
              I'm a third-year computer science student at VIT-AP (graduating 2027) focused on artificial intelligence, machine learning, and backend systems.
            </p>
            <p>
              Most of my recent work involves making machine learning models run under real-world constraints—such as fine-tuning and quantizing computer vision models to run locally on low-power edge hardware in poultry sheds, building adaptive psychometric evaluation engines with Item Response Theory and Thompson Sampling, and architecting asynchronous quantitative forecast backends in FastAPI with sub-45ms response budgets.
            </p>
            <p>
              I care a lot about data pipeline resilience, statistical bounds over blind prompting, and writing typed, clean software that is easy to debug at 2 AM.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
            Work Experience
          </h2>

          <div className="space-y-8">
            {/* Trebirth */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Computer Vision / AI Intern
                  </h3>
                  <div className="text-xs text-zinc-400">
                    Trebirth Pvt. Ltd • Remote
                  </div>
                </div>
                <div className="text-xs font-mono text-zinc-500">
                  Jan 2026 – Mar 2026
                </div>
              </div>

              <ul className="text-xs text-zinc-300 space-y-2 list-disc pl-4 leading-relaxed">
                <li>
                  Spearheaded <strong className="text-zinc-200">DeadChickDetector</strong>, an industrial computer vision pipeline using YOLOv8s to automate poultry mortality detection and counting from surveillance feeds.
                </li>
                <li>
                  Built a preprocessing and augmentation pipeline for 400+ samples via Roboflow (using Mosaic and HSV color space shifts), making detection robust against changing shed lighting, dust, and crowded bird postures.
                </li>
                <li>
                  Fine-tuned the model over 110 epochs using AdamW optimizer with cosine learning rate decay, reaching <strong className="text-zinc-200">95.76% Precision, 96.65% Recall, and a 96.20% F1-score</strong>.
                </li>
                <li>
                  Exported and quantized model weights to INT8 ONNX Runtime and TensorFlow Lite (TFLite) for low-latency edge deployment on single-board computers without expensive cloud GPUs.
                </li>
                <li>
                  Awarded a formal <strong className="text-zinc-200">Letter of Recommendation (LOR) for Engineering Impact</strong> by Executive Directors Mukund Choudhary and Maitree Dedhia for technical execution and production delivery.
                </li>
              </ul>
            </div>

            {/* Meetmux */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    AI Intern – Intelligent Exam Portal
                  </h3>
                  <div className="text-xs text-zinc-400">
                    Meetmux • Remote
                  </div>
                </div>
                <div className="text-xs font-mono text-zinc-500">
                  Jun 2025 – Sep 2025
                </div>
              </div>

              <ul className="text-xs text-zinc-300 space-y-2 list-disc pl-4 leading-relaxed">
                <li>
                  Architected core ML engines for an adaptive testing platform, implementing Contextual Thompson Sampling Bandits and Item Response Theory (2PL IRT) for dynamic question difficulty selection.
                </li>
                <li>
                  Benchmarked student performance estimators across XGBoost, LightGBM, and CatBoost, improving next-question correctness prediction accuracy over baseline heuristics.
                </li>
                <li>
                  Engineered asynchronous FastAPI microservices backed by Neon PostgreSQL and Alembic migrations with idempotent attempt persistence and replay-protected proctoring verification.
                </li>
                <li>
                  Integrated an AI Tutor module leveraging LLMs with structured prompt routing and graceful fallback to cached pedagogical explanations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Operating Principles / Work Ethics */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
            How I Think About Engineering
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1.5">
              <h3 className="text-xs font-semibold text-zinc-200">
                01. Data pipelines over hyperparameter sweeps
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                In agricultural environments, lenses get dirty and lighting changes wildly. Hand-curating 400+ custom Mosaic and HSV augmentations in Roboflow did far more for model reliability than tuning learning rates ever could.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1.5">
              <h3 className="text-xs font-semibold text-zinc-200">
                02. Mathematical grounding over prompt wrappers
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                At Meetmux, we formulated question difficulty adaptation through 2PL Item Response Theory and Thompson Sampling Bandits rather than asking an LLM to guess. Deterministic models provide bounded, predictable outcomes.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1.5">
              <h3 className="text-xs font-semibold text-zinc-200">
                03. Edge feasibility as a first-class constraint
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                If an agricultural CV model needs an expensive cloud GPU instance for every camera stream, it won't survive farm economics. Exporting and quantizing to INT8 ONNX and TFLite brings inference to edge hardware with &gt;60% memory savings.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1.5">
              <h3 className="text-xs font-semibold text-zinc-200">
                04. Transactional guarantees &amp; clean backends
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Machine learning without reliable data infrastructure fails quickly. I write async FastAPI microservices with Alembic schema migrations on PostgreSQL, idempotent attempt persistence, and multi-tiered fallback cascades.
              </p>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
              Selected Projects
            </h2>
            <a
              href="https://github.com/Sahil2518?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1 font-mono transition-colors"
            >
              All 18+ repos on GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
            {/* Northgate */}
            <div className="py-4 project-row">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <a
                    href="https://github.com/Sahil2518/Northgate-AI-Stock-Predictor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover-link inline-flex items-center gap-1"
                  >
                    Northgate AI Quantitative Terminal &amp; Equity Predictor
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Equity forecasting terminal featuring an 8-model time-series benchmarking suite (PyTorch LSTM, GRU, XGBoost) and Markowitz Modern Portfolio Theory (MPT) optimization with FinBERT streaming news sentiment ablation. Backend built in async FastAPI with JWT multi-tenancy serving &lt;45ms predictions.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-zinc-400">
                    <span>PyTorch</span> • <span>XGBoost</span> • <span>FinBERT</span> • <span>FastAPI</span> • <span>SQLite</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">2026</span>
              </div>
            </div>

            {/* DeadChickDetector */}
            <div className="py-4 project-row">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <a
                    href="https://github.com/Sahil2518/DeadChickDetector"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover-link inline-flex items-center gap-1"
                  >
                    DeadChickDetector (Industrial Edge CV Pipeline)
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Computer vision pipeline using YOLOv8s to automate poultry mortality detection from real surveillance feeds. Trained over 110 epochs with AdamW, reaching 95.76% precision, 96.65% recall, and 96.20% F1. Quantized to INT8 ONNX and TFLite for edge single-board computers. Commended with formal LOR at Trebirth.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-zinc-400">
                    <span>Python</span> • <span>YOLOv8s</span> • <span>Roboflow</span> • <span>ONNX</span> • <span>TFLite</span> • <span>OpenCV</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">2026</span>
              </div>
            </div>

            {/* PlaceMux */}
            <div className="py-4 project-row">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <a
                    href="https://github.com/Sahil2518/ResumeMatcher_FULL_TRANSFER"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover-link inline-flex items-center gap-1"
                  >
                    PlaceMux 7-Layer AI Candidate Matching Engine
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Semantic matching engine evaluating candidate resumes against job descriptions without naive regex keyword matching. Implemented LLM entity extraction standardized to the European ESCO Skill Ontology with automated semantic fallback to eliminate false-positive rejections.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-zinc-400">
                    <span>Python</span> • <span>Gemini API</span> • <span>ESCO Ontology</span> • <span>Scikit-learn</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">2026</span>
              </div>
            </div>

            {/* Hybrid Assistant */}
            <div className="py-4 project-row">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <a
                    href="https://github.com/Sahil2518/AI-Assistant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover-link inline-flex items-center gap-1"
                  >
                    Hybrid Context-Aware Conversational Agent
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Conversational agent featuring a 3-tier intent classification cascade (Rule-based, TF-IDF + Ensemble ML, and Deep Learning embeddings) with persistent SQLite memory and grounded Gemini API fallback.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-zinc-400">
                    <span>Python</span> • <span>PyTorch</span> • <span>NLTK</span> • <span>TF-IDF</span> • <span>Gemini API</span> • <span>SQLite</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">2025</span>
              </div>
            </div>

            {/* Travelling destinations */}
            <div className="py-4 project-row">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <a
                    href="https://github.com/Sahil2518/Travelling-destinations-website"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover-link inline-flex items-center gap-1"
                  >
                    Travelling Destinations Discovery Website
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Responsive travel exploration website showcasing various tourist destinations with structured sections and Node/Express backend routing.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-zinc-400">
                    <span>HTML5</span> • <span>CSS3</span> • <span>JavaScript</span> • <span>Node.js</span> • <span>Express.js</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">2025</span>
              </div>
            </div>

            {/* Netflix clone */}
            <div className="py-4 project-row">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <a
                    href="https://github.com/Sahil2518/netflix-clone"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover-link inline-flex items-center gap-1"
                  >
                    Netflix-Inspired Interface Replica
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Responsive streaming UI replicating media carousels, responsive navigation, and dynamic banners using vanilla DOM manipulation.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-zinc-400">
                    <span>HTML</span> • <span>CSS</span> • <span>JavaScript</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 shrink-0">2025</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
            Technical Skills
          </h2>

          <div className="space-y-2.5 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <span className="text-zinc-400 font-medium w-36 shrink-0">Languages:</span>
              <span className="text-zinc-200">Python, Java, SQL, JavaScript, HTML5, CSS3</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <span className="text-zinc-400 font-medium w-36 shrink-0">AI &amp; Machine Learning:</span>
              <span className="text-zinc-200">PyTorch, YOLOv8s, XGBoost, LightGBM, CatBoost, Scikit-learn, OpenCV, FinBERT, Thompson Sampling, 2PL IRT</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <span className="text-zinc-400 font-medium w-36 shrink-0">Edge &amp; Deployment:</span>
              <span className="text-zinc-200">ONNX Runtime, TensorFlow Lite (TFLite), INT8 Model Quantization, Edge AI on SBCs, Docker</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <span className="text-zinc-400 font-medium w-36 shrink-0">Backend &amp; DB:</span>
              <span className="text-zinc-200">FastAPI, PostgreSQL (Neon), SQLAlchemy, Alembic, SQLite, Node.js, Express.js, REST APIs</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <span className="text-zinc-400 font-medium w-36 shrink-0">Developer Tools:</span>
              <span className="text-zinc-200">Git, GitHub, VS Code, Linux/Bash, Roboflow, Postman, Pytest</span>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
            Education &amp; Credentials
          </h2>

          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-baseline">
              <div>
                <div className="font-semibold text-white">Vellore Institute of Technology (VIT-AP)</div>
                <div className="text-zinc-400">B.Tech in Computer Science and Engineering (Spec. in AI &amp; ML)</div>
              </div>
              <span className="font-mono text-zinc-500">2023 – 2027</span>
            </div>

            <div className="flex justify-between items-baseline">
              <div>
                <div className="font-semibold text-white">Oracle Cloud Infrastructure (OCI)</div>
                <div className="text-zinc-400">2025 Certified Generative AI Professional</div>
              </div>
              <span className="font-mono text-zinc-500">Issued 2025</span>
            </div>

            <div className="flex justify-between items-baseline">
              <div>
                <div className="font-semibold text-white">Trebirth Pvt. Ltd</div>
                <div className="text-zinc-400">Letter of Recommendation (LOR) for Engineering Impact by Executive Directors</div>
              </div>
              <span className="font-mono text-zinc-500">Issued March 2026</span>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="space-y-4 pt-4 border-t border-zinc-800">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
            Get in Touch
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            I'm looking for Summer / Fall 2026 AI and ML engineering internships, research roles, or technical collaborations. If you're building something interesting, feel free to reach out.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="mailto:sahilagarwal1691@gmail.com"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-mono transition-colors border border-zinc-700"
            >
              <Mail className="w-3.5 h-3.5 text-zinc-400" />
              <span>sahilagarwal1691@gmail.com</span>
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-colors border border-zinc-800"
              title="Copy email address"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
            </button>

            <a
              href="tel:+919123918729"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-colors border border-zinc-800"
            >
              <Phone className="w-3.5 h-3.5 text-zinc-400" />
              <span>+91 9123918729</span>
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
          <div>Sahil Agarwal • VIT-AP '27</div>
          <div className="flex gap-4">
            <a href="https://github.com/Sahil2518" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">GitHub</a>
            <a href="https://linkedin.com/in/sahil-agarwal-733347273" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">LinkedIn</a>
            <a href="/Sahil_Agarwal_AI_Engineer_Resume.pdf" download="Sahil_Agarwal_AI_Engineer_Resume.pdf" className="hover:text-zinc-300">Resume PDF</a>
          </div>
        </footer>

      </main>
    </div>
  )
}

export default App
