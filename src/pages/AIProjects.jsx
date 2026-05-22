"use client"

import { useMemo, useState } from "react"
import {
  ArrowRight,
  Brain,
  Bot,
  Cpu,
  Eye,
  Mail,
  MessageSquare,
  Search,
  Sparkles,
} from "lucide-react"

export default function AIProjects() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const domains = [
    {
      title: "Machine Learning",
      desc: "Predictive models & intelligent algorithms",
      icon: Brain,
    },
    {
      title: "Deep Learning",
      desc: "Neural networks & advanced pattern recognition",
      icon: Cpu,
    },
    {
      title: "Computer Vision",
      desc: "Image & video analysis systems",
      icon: Eye,
    },
    {
      title: "Natural Language Processing",
      desc: "Text understanding & language models",
      icon: MessageSquare,
    },
    {
      title: "Generative AI",
      desc: "Content creation & LLM-powered tools",
      icon: Sparkles,
    },
    {
      title: "Agentic AI",
      desc: "Autonomous agents & multi-agent systems",
      icon: Bot,
    },
  ]

  const projects = [
    {
      title: "AI Chatbot Solution",
      category: "NLP",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
      desc: "Intelligent chatbot for customer support automation.",
      tags: ["Python", "OpenAI", "LangChain"],
    },
    {
      title: "Smart Attendance System",
      category: "Computer Vision",
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop",
      desc: "Automated attendance using facial recognition.",
      tags: ["OpenCV", "Deep Learning"],
    },
    {
      title: "Loan Approval Prediction",
      category: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
      desc: "AI model predicting loan eligibility.",
      tags: ["Python", "scikit-learn"],
    },
    {
      title: "House Price Prediction",
      category: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
      desc: "AI system predicting property value.",
      tags: ["Regression Models", "Python"],
    },
    {
      title: "Used Vehicle Price Prediction",
      category: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
      desc: "Predicts old vehicle resale price.",
      tags: ["Random Forest", "Python"],
    },
    {
      title: "AI Resume Screening",
      category: "NLP",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
      desc: "Automatically ranks resumes using AI.",
      tags: ["NLP", "Python"],
    },
    {
      title: "Sales Forecasting Dashboard",
      category: "Power BI",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
      desc: "Predictive analytics dashboard for businesses.",
      tags: ["Power BI", "DAX"],
    },
    {
      title: "AI Document Analyzer",
      category: "NLP",
      image:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
      desc: "Extracts insights from documents.",
      tags: ["NLP", "Python"],
    },
    {
      title: "AI Recommendation Engine",
      category: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
      desc: "Product recommendation system.",
      tags: ["Collaborative Filtering", "Python"],
    },
    {
      title: "AI Fraud Detection",
      category: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop",
      desc: "Detects financial fraud using anomaly detection.",
      tags: ["Time Series", "Python"],
    },
    {
      title: "Medical Image Diagnosis AI",
      category: "Deep Learning",
      image:
        "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1200&auto=format&fit=crop",
      desc: "Detects disease patterns in medical images.",
      tags: ["Deep Learning", "PyTorch"],
    },
    {
      title: "AI Voice Assistant",
      category: "NLP",
      image:
        "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?q=80&w=1200&auto=format&fit=crop",
      desc: "Voice-based assistant for task automation.",
      tags: ["Speech Recognition", "Python"],
    },
    {
      title: "Generative AI Content Creator",
      category: "Generative AI",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      desc: "Auto content generation system.",
      tags: ["GPT", "LangChain"],
    },
    {
      title: "AI Code Assistant",
      category: "Generative AI",
      image:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
      desc: "Coding assistant powered by LLM.",
      tags: ["LLM", "Python"],
    },
    {
      title: "Agentic AI Task Automation",
      category: "Agentic AI",
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop",
      desc: "Autonomous agents completing complex tasks.",
      tags: ["LangChain", "Python"],
    },
    {
      title: "Multi-Agent Collaboration",
      category: "Agentic AI",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      desc: "Agents cooperating to solve workflows.",
      tags: ["CrowdAI", "Python"],
    },
    {
      title: "MCP Integration Platform",
      category: "Agentic AI",
      image:
        "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?q=80&w=1200&auto=format&fit=crop",
      desc: "Multi-agent coordination platform.",
      tags: ["MCP", "LangChain"],
    },
    {
      title: "AI Smart Surveillance",
      category: "Computer Vision",
      image:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop",
      desc: "Real-time threat detection system.",
      tags: ["YOLO", "OpenCV"],
    },
    {
      title: "Predictive Maintenance AI",
      category: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1531497865141-843dff015090?q=80&w=1200&auto=format&fit=crop",
      desc: "Predicts equipment failure before it happens.",
      tags: ["Time Series", "Python"],
    },
    {
      title: "AI Video Generator",
      category: "Generative AI",
      image:
        "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
      desc: "Generates marketing videos automatically from text prompts.",
      tags: ["LLM", "GAN"],
    },
    {
      title: "AI Personal Assistant Agent",
      category: "Agentic AI",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
      desc: "Autonomous assistant that performs tasks online.",
      tags: ["LLM", "Agentic AI"],
    },
  ]

  const categories = [
    "All",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "Generative AI",
    "Agentic AI",
    "Power BI",
  ]

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase()) ||
        project.desc.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [projects, search, selectedCategory])

  return (
    <div className="min-h-screen overflow-hidden bg-[#020817] text-white">
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
              AI & DATA SCIENCE
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="text-white">AI & Data Science</span>
              <br />
              <span className="text-red-500">Projects</span>
            </h1>
            <p className="mb-6 max-w-xl text-lg text-slate-400 md:text-xl">
              Transforming ideas into intelligent solutions — from predictive analytics to autonomous agents.
            </p>
            <p className="mb-10 italic text-red-400">
              “Real-world AI solutions for modern businesses”
            </p>
            <div className="mb-16 flex flex-wrap gap-4">
              <button className="rounded-full bg-red-500 px-8 py-4 text-lg font-semibold transition hover:bg-red-600">
                Start Your AI Project
              </button>
              <button className="rounded-full border border-red-500 px-8 py-4 text-lg font-semibold transition hover:bg-red-500/10">
                View All Works
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <h3 className="text-3xl font-bold text-red-500 md:text-5xl">50+</h3>
                <p className="mt-2 text-slate-400">AI Projects</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-red-500 md:text-5xl">30+</h3>
                <p className="mt-2 text-slate-400">Models Deployed</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-red-500 md:text-5xl">40+</h3>
                <p className="mt-2 text-slate-400">Clients Served</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
                label: "DEEP LEARNING",
                title: "Neural networks & AI",
              },
              {
                img: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1200&auto=format&fit=crop",
                label: "GENERATIVE AI",
                title: "LLM-powered tools",
              },
              {
                img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop",
                label: "COMPUTER VISION",
                title: "Image analysis",
              },
              {
                img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop",
                label: "AGENTIC AI",
                title: "Autonomous agents",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-red-500/20 bg-[#081120]"
              >
                <img src={item.img} alt={item.title} className="h-64 w-full object-cover" />
                <div className="p-6">
                  <p className="mb-2 text-sm tracking-widest text-red-500">{item.label}</p>
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
            INNOVATION LAB
          </div>
          <h2 className="mb-6 text-4xl font-bold md:text-6xl">Our AI Innovation Lab</h2>
          <p className="mb-6 text-lg leading-8 text-slate-400 md:text-xl">
            SKLASSICS TECHNOLOGIES builds intelligent AI systems that drive real business value — from Machine Learning and Deep Learning to NLP, Computer Vision, Generative AI, and Agentic AI.
          </p>
          <p className="text-lg leading-8 text-slate-400 md:text-xl">
            We combine cutting-edge research with practical engineering to deliver production-ready AI solutions. Our team works across the full AI spectrum — from data pipelines and model training to deployment and monitoring.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
              EXPERTISE
            </div>
            <h2 className="mb-4 text-4xl font-bold md:text-6xl">AI Domains</h2>
            <p className="text-lg text-slate-400 md:text-xl">
              Deep expertise across the most impactful areas of artificial intelligence.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {domains.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-[#07111f] p-10 transition hover:border-red-500/40"
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10">
                  <item.icon className="h-10 w-10 text-red-500" />
                </div>
                <h3 className="mb-4 text-3xl font-bold">{item.title}</h3>
                <p className="text-lg text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
              PORTFOLIO
            </div>
            <h2 className="mb-4 text-4xl font-bold md:text-6xl">Featured AI Projects</h2>
            <p className="text-lg text-slate-400 md:text-xl">
              Explore our growing portfolio of AI and Data Science solutions.
            </p>
          </div>

          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                    selectedCategory === category
                      ? "border-red-500 bg-red-500/10 text-red-500"
                      : "border-white/10 bg-[#08111f] text-slate-300 hover:border-red-500/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="mx-auto w-full max-w-xl border border-white/10 bg-[#111c2d] rounded-3xl px-5 py-4">
              <div className="flex items-center gap-3 text-slate-400">
                <Search className="h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-base text-white outline-none placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <div
                key={`${project.title}-${index}`}
                className="overflow-hidden rounded-3xl border border-white/10 bg-[#07111f] transition hover:-translate-y-1 hover:border-red-500/40"
              >
                <img src={project.image} alt={project.title} className="h-72 w-full object-cover" />
                <div className="p-8">
                  <div className="mb-4 inline-flex rounded-full bg-red-500/10 px-4 py-2 text-sm tracking-widest text-red-500">
                    {project.category}
                  </div>
                  <h3 className="mb-4 text-3xl font-bold">{project.title}</h3>
                  <p className="mb-6 text-lg text-slate-400">{project.desc}</p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#0b1728] px-3 py-2 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="inline-flex items-center gap-2 text-lg font-semibold text-red-500 transition hover:text-red-400">
                    Request Details
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="mt-12 rounded-3xl border border-white/10 bg-[#08111f] p-10 text-center text-lg text-slate-400">
              No projects found.
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-24 bg-[#030814]">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
            TRENDING
          </div>
          <h2 className="mb-4 text-4xl font-bold md:text-6xl">Advanced AI Solutions</h2>
          <p className="mb-12 text-lg text-slate-400 md:text-xl">
            Cutting-edge AI projects trending in the market — from AR face filters to autonomous agents.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "AI Snapchat Filters",
                desc: "Real-time face filters similar to Snapchat and Instagram.",
                tags: ["OpenCV", "MediaPipe", "Deep Learning"],
                image:
                  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
                category: "Computer Vision",
              },
              {
                title: "Blur to Clear Image Enhancement",
                desc: "Converts blurry images into clear high-resolution images.",
                tags: ["Super Resolution GAN", "PyTorch"],
                image:
                  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
                category: "Deep Learning",
              },
              {
                title: "AI Image Background Remover",
                desc: "Automatically removes image backgrounds for e-commerce.",
                tags: ["U-Net", "DeepLab"],
                image:
                  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
                category: "Computer Vision",
              },
              {
                title: "AI Photo Restoration System",
                desc: "Restores old damaged photographs automatically.",
                tags: ["GAN Models"],
                image:
                  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
                category: "Deep Learning",
              },
              {
                title: "AI Video Caption Generator",
                desc: "Generates captions automatically for videos.",
                tags: ["Transformer", "Computer Vision"],
                image:
                  "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
                category: "NLP",
              },
              {
                title: "AI Video Object Tracking",
                desc: "Tracks objects and people in surveillance footage.",
                tags: ["YOLO", "Deep SORT"],
                image:
                  "https://images.unsplash.com/photo-1485217988980-11786ced9454?q=80&w=1200&auto=format&fit=crop",
                category: "Computer Vision",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-3xl border border-white/10 bg-[#07111f] transition hover:border-red-500/40"
              >
                <img src={item.image} alt={item.title} className="h-72 w-full object-cover" />
                <div className="p-8">
                  <div className="mb-4 inline-flex rounded-full bg-red-500/10 px-4 py-2 text-sm tracking-widest text-red-500">
                    {item.category}
                  </div>
                  <h3 className="mb-4 text-3xl font-bold">{item.title}</h3>
                  <p className="mb-6 text-lg text-slate-400">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#0b1728] px-3 py-2 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
            INDUSTRIES
          </div>
          <h2 className="mb-4 text-4xl font-bold md:text-6xl">Industries We Serve</h2>
          <p className="text-lg text-slate-400 md:text-xl">
            AI solutions tailored for diverse industry verticals.
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Finance", desc: "Fraud detection, risk analysis & trading algorithms." },
            { title: "Healthcare", desc: "Medical imaging, diagnostics & patient analytics." },
            { title: "Retail", desc: "Recommendations, demand forecasting & pricing." },
            { title: "Real Estate", desc: "Price prediction, market analysis & valuation." },
            { title: "Education", desc: "Adaptive learning, grading & content generation." },
            { title: "Manufacturing", desc: "Predictive maintenance, quality control & automation." },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-[#07111f] p-8 transition hover:border-red-500/40"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 text-2xl font-semibold">
                {item.title.charAt(0)}
              </div>
              <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>
              <p className="text-lg text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 bg-[#030814]">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
            IMPACT
          </div>
          <h2 className="mb-4 text-4xl font-bold md:text-6xl">Business Impact</h2>
          <p className="text-lg text-slate-400 md:text-xl">
            How AI transforms operations and drives growth.
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
          {[
            { title: "Automation", desc: "Eliminate repetitive tasks with intelligent automation." },
            { title: "Cost Reduction", desc: "Lower operational costs through AI-driven efficiency." },
            { title: "Faster Decisions", desc: "Real-time analytics for rapid, data-driven decisions." },
            { title: "Smart Analytics", desc: "Unlock hidden patterns and actionable business insights." },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-[#07111f] p-8 transition hover:border-red-500/40"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 text-2xl font-semibold">
                •
              </div>
              <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>
              <p className="text-lg text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
            TECH
          </div>
          <h2 className="mb-4 text-4xl font-bold md:text-6xl">Technology Stack</h2>
          <p className="mb-12 text-lg text-slate-400 md:text-xl">
            Industry-leading tools and frameworks powering our AI solutions.
          </p>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {["Python", "TensorFlow", "PyTorch", "OpenCV", "Scikit-learn", "LangChain", "OpenAI", "HuggingFace", "Power BI", "FastAPI"].map((tech) => (
              <div
                key={tech}
                className="rounded-3xl border border-white/10 bg-[#07111f] px-5 py-4 text-center text-sm font-semibold text-slate-200 transition hover:border-red-500/40 hover:text-white"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 bg-[#030814]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="mb-5 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm tracking-widest text-red-500">
              FUTURE
            </div>
            <h2 className="mb-4 text-4xl font-bold md:text-6xl">Future AI Innovations</h2>
            <p className="text-lg text-slate-400 md:text-xl">
              What’s next on our AI roadmap.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Autonomous Agents", desc: "Self-operating AI systems that plan, decide, and act independently." },
              { title: "AI Copilots", desc: "Intelligent assistants embedded in every workflow and application." },
              { title: "AI Automation Systems", desc: "End-to-end automated pipelines replacing manual processes." },
              { title: "Intelligent Dashboards", desc: "Self-updating analytics that surface insights proactively." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-[#07111f] p-8 transition hover:border-red-500/40"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 text-2xl font-semibold">
                  →
                </div>
                <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>
                <p className="text-lg text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-[40px] bg-[#081120] p-16 text-center shadow-[0_0_80px_rgba(0,0,0,0.35)]">
          <h2 className="mb-4 text-5xl font-bold md:text-6xl">
            Build Your <span className="text-red-500">AI Solution</span>
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-lg text-slate-400 md:text-xl">
            Ready to harness the power of AI? Let’s build intelligent systems that transform your business.
          </p>
          <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-full bg-red-500 px-10 py-4 text-lg font-semibold transition hover:bg-red-600">
              Get In Touch →
            </button>
            <button className="rounded-full border border-red-500 px-10 py-4 text-lg font-semibold text-white transition hover:bg-red-500/10">
              Explore Our Work →
            </button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "30+", label: "AI Solutions" },
              { value: "100+", label: "Happy Clients" },
              { value: "5+", label: "Years Experience" },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-[#07111f] p-8">
                <h3 className="text-4xl font-bold text-red-500">{item.value}</h3>
                <p className="mt-3 text-lg text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-[40px] border border-red-500/20 bg-gradient-to-r from-[#13060b] to-[#081120] p-12 lg:flex-row lg:items-center">
          <div>
            <p className="mb-4 text-sm tracking-widest text-red-500">STAY UPDATED</p>
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">Get Exclusive Updates</h2>
            <p className="max-w-2xl text-lg text-slate-400 md:text-xl">
              Subscribe for the latest projects, AI innovations, and updates.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex items-center gap-3 rounded-2xl bg-[#111c2d] px-6 py-4">
              <Mail className="text-slate-400" />
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent outline-none text-white placeholder:text-slate-500"
              />
            </div>
            <button className="rounded-2xl bg-red-500 px-8 py-4 text-lg font-semibold transition hover:bg-red-600">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}