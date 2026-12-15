import type { Project } from "./types";

const R = "/media/research/";

export const projects: Project[] = [
  {
    title: "Real-Time Small-Object Detection for UAVs",
    period: "2025 - 2026",
    tag: "IEEE Access (Q1) · CMC · RTIS 2025 · TAIMMA 2027",
    summary:
      "Drone imagery is dominated by tiny, densely packed objects that standard detectors miss. VN-YOLO preserves fine detail and recalibrates multi-scale features so small objects survive the network, while staying light enough to run in real time on a Jetson Orin Nano.",
    highlights: [
      "Evaluated on VisDrone; runs in real time on a Jetson Orin Nano.",
      "Earlier variant: YOLOv11n + BiFPN, C3Ghost, CBAM and MPDIoU (RTIS 2025).",
      "SP-GhostYOLO (TAIMMA 2027): 1.82 M parameters, +4.0 mAP50 over YOLO11n on VisDrone, 134 FPS network inference on Jetson Orin Nano Super with TensorRT.",
      "Online test-time adaptation of a daytime detector to night-time UAV video (CMC): AP50 53.3 → 58.7 on UAVDT night, tiny vehicles 4.0 → 15.3.",
      "RAVEN (TAIMMA 2027): calibrated adaptive tile selection - 63% fewer tiles than full slicing, higher AP and median latency 122 → 75 ms on VisDrone.",
      "Safe 3D UAV navigation with deep RL and a delay-aware action shield (TAIMMA 2027).",
      "Applied in the Zalo AI Challenge 2025 AeroEyes drone track (custom hexacopter + Jetson).",
    ],
    tech: ["PyTorch", "YOLOv11", "BiFPN", "CBAM", "VisDrone", "Jetson Orin Nano", "TensorRT"],
    image: R + "uav.jpg",
  },
  {
    title: "Vision-Based Lane Keeping with Sliding Mode Control",
    period: "2024 - 2026",
    tag: "EIDT 2025 · CMC",
    summary:
      "A lane-keeping controller that couples Hough-transform lane perception with boundary-layer sliding mode control, validated in a Unity simulator and on physical cars. Follow-up work tunes the controller with sample-efficient Bayesian optimisation.",
    tech: ["OpenCV", "Hough transform", "Sliding mode control", "Bayesian optimisation", "Unity"],
    image: R + "lane_sim.jpg",
    videos: [
      { src: R + "mo_phong.mp4", label: "Simulation" },
      { src: R + "bam_lane.mp4", label: "Lane following on a real car" },
    ],
  },
  {
    title: "Autonomous Racing Cars",
    period: "2023 - 2025",
    tag: "3rd Prize · HCMUTE × Fujikura 2025",
    summary:
      "Perception and control stack for student autonomous-car competitions: lane and sign detection, PID/sliding-mode steering and obstacle avoidance, developed in simulation and deployed on Jetson-powered cars.",
    tech: ["Jetson Nano", "YOLO", "PID", "Lidar", "Arduino"],
    image: "/media/gallery/ute_2025.jpg",
    videos: [
      { src: R + "xe_ute.mp4", label: "HCMUTE × Fujikura 2025" },
      { src: R + "uit_racingcar.mp4", label: "UIT Car Racing" },
    ],
  },
  {
    title: "Multimodal Edge AI on NVIDIA Jetson",
    period: "2024 - 2025",
    tag: "Edge AI",
    summary:
      "Running vision-language and open-vocabulary models fully on-device: Live LLaVA scene understanding, OWL-ViT / NanoOWL detection, and an offline voice assistant for FPT University using speech recognition and retrieval-augmented generation.",
    tech: ["LLaVA", "OWL-ViT", "NanoOWL", "RAG", "Speech recognition", "Jetson Orin Nano"],
    image: R + "jetson.jpg",
    videos: [
      { src: R + "live_LLaVA.mp4", label: "Live LLaVA" },
      { src: R + "OWL.mp4", label: "NanoOWL open-vocabulary detection" },
      { src: R + "OWL_terminal.mp4", label: "NanoOWL (terminal)" },
      { src: R + "chatbotonjetson.mp4", label: "Voice assistant on Jetson" },
    ],
  },
  {
    title: "Explainable Predictive Maintenance",
    period: "2026",
    tag: "IEEE Access (Q1) · EIDT · SIMC · ATC 2026",
    summary:
      "Explainable models for bearing-fault diagnosis and remaining-useful-life prediction in digital-twin settings - a physics-informed transformer tuned with TLBO, an envelope-enhanced BiLSTM with LLM-generated reasoning, a leakage-aware audit of how such results are evaluated, and VTOI - a transparent vibration health index whose real contribution to RUL prediction is tested with a ten-arm control battery.",
    tech: ["Transformers", "BiLSTM", "LLM reasoning", "Signal processing", "Health indicators", "XAI"],
    image: "",
  },
  {
    title: "AI for Agriculture & Remote Sensing",
    period: "2026",
    tag: "JKSU-CIS (Q1) · EAI FISAT 2026",
    summary:
      "Crop-disease recognition from Sentinel-2 multispectral imagery with a spectral-adapted Vision Transformer, plus TNRD - a field-collected rice-leaf dataset from Tay Ninh with SAM-guided background suppression - and efficient transfer learning for durian leaves.",
    tech: ["Vision Transformer", "Sentinel-2", "SAM", "Transfer learning", "Explainability"],
    image: "",
  },
  {
    title: "Jetbot Obstacle Avoidance",
    period: "2024",
    tag: "Robotics",
    summary:
      "NVIDIA Jetbot that detects and avoids obstacles from its camera feed with a deep-learning model running in real time on a Jetson Nano.",
    tech: ["Jetson Nano", "Deep learning", "PyTorch", "Robotics"],
    image: R + "jetbot.jpg",
    videos: [{ src: R + "vat_can.mp4", label: "Obstacle avoidance" }],
  },
  {
    title: "LLM Agents & Applied NLP",
    period: "2024 - 2025",
    tag: "Outstanding Paper 2024",
    summary:
      "Applied LLM systems built for competitions and research: a LangChain legal question-answering system (Outstanding Paper, 2024), an LLM-orchestrated multi-model forex trading agent (RESFES 2025 finalist) and an AI admissions assistant (ATTACKER 2025 Top 10).",
    tech: ["LangChain", "LLMs", "RAG", "Multi-agent", "FastAPI"],
    image: "/media/gallery/capstone_2024_group.jpg",
  },
];
