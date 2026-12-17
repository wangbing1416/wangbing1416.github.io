// ========================================
// 论文数据 - 添加新论文时只需在此数组中添加对象
// ========================================
// 数据格式说明:
// - title: 论文标题
// - authors: 作者列表 (Bing Wang 会自动高亮)
// - venue: 会议/期刊全称，年份
// - tags: 标签数组，如 ["CCF-A"]
// - cardVenue: 保留旧版代表作卡片的永久链接
// - selected: 是否展示在首页 Selected Publications，如 true
// - links: 链接数组，格式: [["显示文本", "URL"]]
//           可选: Paper, ArXiv, Code, Poster, Slide, Project
//
// 示例:
// {
//     title: "论文标题",
//     authors: "作者名, <span class=\"font-medium text-accent\">Bing Wang</span>, 其他作者",
//     venue: "会议/期刊名, 2024",
//     tags: ["CCF-A"],
//     links: [
//         ["Paper", "https://..."],
//         ["Code", "https://github.com/..."]
//     ]
// }

const _conf = [
    {
        cardVenue: "ICLR",
        title: "When and Where Should Teachers Stop Teaching? Local Discriminability Collapse in Strong-to-Weak On-Policy Distillation",
        authors: "Kaiyuan Liu, Ziyuan Zhuang, Yang Bai, <span class=\"font-medium text-accent\">Bing Wang</span>, Rongxiang Weng*",
        venue: "International Conference on Learning Representations (ICLR), 2027",
        tags: ["CCF-A"],
        selected: false,
        links: [["ArXiv", "https://arxiv.org/abs/2605.13643"]]
    },
    {
        cardVenue: "NeurIPS",
        title: "Estimating and Orthogonalizing Unknown Pre-training Gradients for Continual Fine-tuning of Large Language Models",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Changchun Li, Xin-Qiang Cai, Lin Yuanbo Wu, Ximing Li*, Gang Niu, Masashi Sugiyama",
        venue: "Annual Conference on Neural Information Processing Systems (NeurIPS), 2026",
        tags: ["CCF-A"],
        selected: true,
        links: [["Paper", "https://neurips.cc/virtual/2026/poster/152597"], ["ArXiv", "https://arxiv.org/abs/2609.30935"], ["Code", "https://github.com/wangbing1416/EoupCT"]]
    },
    {
        title: "Unveiling Color-induced Emotions latent in Image-Text Expressions from Dual Perceptual Pathways",
        authors: "Changrong Min, Changchun Li, <span class=\"font-medium text-accent\">Bing Wang</span>, You Lu, Ximing Li",
        venue: "International Conference on Information and Knowledge Management (CIKM), 2026",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1145/3799682.3840794"]]
    },
    {
        title: "Two Important Things You Must Know! Revisiting Clickbait Detection from Perspectives of Humans' Cognition and Emotion",
        authors: "Changrong Min, Changchun Li, Jiayin Yan, <span class=\"font-medium text-accent\">Bing Wang</span>, You Lu, Ximing Li",
        venue: "International Conference on Information and Knowledge Management (CIKM), 2026",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1145/3799682.3840795"]]
    },
     {
        cardVenue: "KDD",
        title: "Are Rationales Necessary and Sufficient? Tuning LLMs for Explainable Misinformation Detection",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Rui Miao, Ximing Li*, Chen Shen*, Shaotian Yan, Changchun Li, kaiyuan liu, Xiaosong Yuan, Jieping Ye",
        venue: "SIGKDD Conference on Knowledge Discovery and Data Mining (KDD), 2026",
        tags: ["CCF-A"],
        selected: true,
        links: [["Paper", "https://doi.org/10.1145/3770855.3817644"], ["ArXiv", "https://arxiv.org/abs/2605.19285"], ["Code", "https://github.com/wangbing1416/LONSREX"], ["Dataset", "https://huggingface.co/datasets/wangbing1416/LonsRex-Misinfomation-SFT"], ]
    },
    {
        cardVenue: "ICML",
        title: "Decomposing the Basic Abilities of Large Language Models: Mitigating Cross-Task Interference in Multi-Task Instruct-Tuning",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Changchun Li, Jinjin Chi, Gang Niu, Masashi Sugiyama",
        venue: "International Conference on Machine Learning (ICML), 2026",
        tags: ["CCF-A"],
        selected: true,
        links: [["Paper", "https://proceedings.mlr.press/v306/wang26ds.html"], ["ArXiv", "https://arxiv.org/abs/2605.05676"], ["Code", "https://github.com/wangbing1416/BADIT"],]
    },
    {
        title: "Uncovering the Gradient Geometry of Long CoT: A Spectral-guided Approach to Reasoning Distillation",
        authors: "Sinan Fan, Xiaofeng Sun, Chen Shen, Chenxi Huang, Shaotian Yan, <span class=\"font-medium text-accent\">Bing Wang</span>, Kaiyuan Liu, Xiaosong Yuan, Liang Xie, Wenxiao Wang, Jun Zhang, Hongyang Chen, Jieping Ye",
        venue: "International Conference on Machine Learning (ICML), 2026",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://proceedings.mlr.press/v306/fan26e.html"]]
    },
    {
        title: "Perturbation Matters in Time Series Forecasting: A Wave-attention-aware Transformer Method",
        authors: "Yiming Wang, Yiqing Su, Ximing Li*, Changchun Li, <span class=\"font-medium text-accent\">Bing Wang</span>",
        venue: "International Joint Conference on Artificial Intelligence (IJCAI), 2026",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://ijcai.org/proceedings/2026/558"]]
    },
    {
        title: "On the Step Length Confounding in LLM Reasoning Data Selection",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Rui Miao, Chen Shen*, Shaotian Yan, Kaiyuan Liu, Ximing Li, Xiaosong Yuan, Sinan Fan, Jun Zhang, Jieping Ye",
        venue: "Annual Meeting of the Association for Computational Linguistics (ACL Findings), 2026",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://aclanthology.org/2026.findings-acl.918/"], ["ArXiv", "https://arxiv.org/abs/2604.06834"], ["Code", "https://github.com/wangbing1416/ASLEC"],
                ["Collection", "https://huggingface.co/collections/wangbing1416/msms-cot-sft"],
                ["Project", "./projects/acl2026_lengthbias.html"]]
    },
    {
        title: "DELRER: Disease Evolution-informed Longitudinal Radiology Report Generation",
        authors: "Kaiyu Wang, <span class=\"font-medium text-accent\">Bing Wang</span>, Changchun Li, You Lu, Yaning Wang, Huimao Zhang, Ximing Li*",
        venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR Findings), 2026",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://ieeexplore.ieee.org/document/11697753"]]
    },
    {
        cardVenue: "ICLR",
        title: "Where Did This Sentence Come From? Tracing Provenance in LLM Reasoning Distillation",
        authors: "Kaiyuan Liu, Shaotian Yan, Rui Miao, <span class=\"font-medium text-accent\">Bing Wang</span>, Chen Shen*, Jun Zhang, Jieping Ye",
        venue: "International Conference on Learning Representations (ICLR 2026), 2026",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://openreview.net/forum?id=Eem0IYVORm"], ["ArXiv", "https://arxiv.org/abs/2512.20908"]]
    },
    {
        cardVenue: "AAAI",
        title: "Enhancing Multimodal Misinformation Detection by Replaying the Whole Story from Image Modality Perspective",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Yanjun Wang, Changchun Li, Lin Yuanbo Wu, Buyu Wang, Shengsheng Wang",
        venue: "AAAI Conference on Artificial Intelligence (AAAI 2026), 2026",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1609/aaai.v40i2.37081"], ["ArXiv", "https://arxiv.org/abs/2511.06284"], ["Code", "https://github.com/wangbing1416/RETSIMD"]]
    },
    {
        title: "Balancing Positive and Negative Classification Error Rates in Positive-Unlabeled Learning",
        authors: "Ximing Li, Yuanchao Dai, <span class=\"font-medium text-accent\">Bing Wang</span>, Changchun Li*, Jianfeng Qu, Renchu Guan",
        venue: "Annual Conference on Neural Information Processing Systems (NeurIPS 2025), 2025",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://proceedings.neurips.cc/paper_files/paper/2025/hash/69fe8120aa136fbc3c2e0fb519950985-Abstract-Conference.html"]]
    },
    {
        title: "Variety Is the Spice of Life: Detecting Misinformation with Dynamic Environmental Representations",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Yiming Wang, Changchun Li, Jiaxu Cui, Renchu Guan, Bo Yang",
        venue: "International Conference on Information and Knowledge Management (CIKM 2025), 2025",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1145/3746252.3761114"], ["ArXiv", "https://arxiv.org/abs/2508.03420"], ["Code", "https://github.com/wangbing1416/MISDER"]]
    },
    {
        cardVenue: "ACM MM",
        title: "Remember Past, Anticipate Future: Learning Continual Multimodal Misinformation Detectors",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Mengzhe Ye, Changchun Li, Bo Fu, Jianfeng Qu, Lin Yuanbo Wu",
        venue: "ACM International Conference on Multimedia (MM 2025), 2025",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1145/3746027.3754759"], ["ArXiv", "https://arxiv.org/abs/2507.05939"], ["Code", "https://github.com/wangbing1416/DAEDCMD"], ["Poster", "./files/MM2025_DAEDCMD_Poster.pdf"]]
    },
    {
        cardVenue: "IJCAI",
        title: "Robust Misinformation Detection by Visiting Potential Commonsense Conflict",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Changchun Li, Bingrui Zhao, Bo Fu, Renchu Guan, Shengsheng Wang*",
        venue: "International Joint Conference on Artificial Intelligence (IJCAI 2025), 2025",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://www.ijcai.org/proceedings/2025/0863.pdf"], ["ArXiv", "https://arxiv.org/abs/2504.21604"], ["Code", "https://github.com/wangbing1416/MD-PCC"], ["Poster", "./files/IJCAI2025_MD-PCC_Poster.pdf"], ["Slide", "./files/IJCAI2025_MD-PCC_Slide.pdf"]]
    },
    {
        cardVenue: "SIGIR",
        title: "Collaboration and Controversy Among Experts: Rumor Early Detection by Tuning a Comment Generator",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Bingrui Zhao, Ximing Li*, Changchun Li, Wanfu Gao, Shengsheng Wang",
        venue: "International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR 2025), 2025",
        tags: ["CCF-A"],
        selected: true,
        links: [["Paper", "https://dl.acm.org/doi/abs/10.1145/3726302.3729928"], ["ArXiv", "https://arxiv.org/abs/2504.04076"], ["Code", "https://github.com/wangbing1416/CAMERED"], ["Project", "./projects/sigir2025_camered.html"], ["Slide", "./files/SIGIR2025_CAMERED_Slide.pdf"]]
    },
    {
        title: "Why Misinformation is Created? Detecting them by Integrating Intent Features",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Changchun Li, Bo Fu, Songwen Pei, Shengsheng Wang",
        venue: "International Conference on Information and Knowledge Management (CIKM 2024), 2024",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://dl.acm.org/doi/10.1145/3627673.3679799"], ["ArXiv", "https://arxiv.org/abs/2407.19196"], ["Code", "https://github.com/wangbing1416/DM-INTER"], ["Slide", "./files/CIKM2024_DM-INTER_Slide.pdf"]]
    },
    {
        title: "Harmfully Manipulated Images Matter in Multimodal Misinformation Detection",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Shengsheng Wang*, Changchun Li, Renchu Guan, Ximing Li*",
        venue: "ACM International Conference on Multimedia (MM 2024), 2024",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://dl.acm.org/doi/10.1145/3664647.3681322"], ["ArXiv", "https://arxiv.org/abs/2407.19192"], ["Code", "https://github.com/wangbing1416/HAMI-M3D"], ["Poster", "./files/MM2024_HAMI-MMD_Poster.pdf"]]
    },
    {
        title: "Positive and Unlabeled Learning with Controlled Probability Boundary Fence",
        authors: "Changchun Li, Yuanchao Dai, Lei Feng, Ximing Li, <span class=\"font-medium text-accent\">Bing Wang</span>, Jihong Ouyang",
        venue: "International Conference on Machine Learning (ICML 2024), 2024",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://proceedings.mlr.press/v235/li24p.html"]]
    },
    {
        title: "WPML3CP: Wasserstein Partial Multi-Label Learning with Dual Label Correlation Perspectives",
        authors: "Ximing Li, Yuanchao Dai, <span class=\"font-medium text-accent\">Bing Wang</span>, Changchun Li*, Renchu Guan, Fangming Gu, Jihong Ouyang",
        venue: "International Joint Conference on Artificial Intelligence (IJCAI 2024), 2024",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://www.ijcai.org/proceedings/2024/0495.pdf"]]
    },
    {
        title: "Aspect-Based Sentiment Analysis with Explicit Sentiment Augmentations",
        authors: "Jihong Ouyang, Zhiyao Yang, Silong Liang, <span class=\"font-medium text-accent\">Bing Wang</span>, Yimeng Wang, Ximing Li*",
        venue: "AAAI Conference on Artificial Intelligence (AAAI 2024), 2024",
        tags: ["CCF-A"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1609/aaai.v38i17.29849"], ["ArXiv", "https://arxiv.org/pdf/2312.10961.pdf"]]
    },
    {
        title: "Unsupervised Aspect Term Extraction by Integrating Sentence-level Curriculum Learning with Token-level Self-paced Learning",
        authors: "Jihong Ouyang, Zhiyao Yang, Chang Xuan, <span class=\"font-medium text-accent\">Bing Wang</span>, Yiyuan Wang, Ximing Li*",
        venue: "International Conference on Information and Knowledge Management (CIKM 2023), 2023",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://dl.acm.org/doi/abs/10.1145/3583780.3615103"]]
    },
    {
        title: "A Contrastive Cross-channel Data Augmentation Framework for Aspect-based Sentiment Analysis",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Liang Ding*, Qihuang Zhong, Ximing Li, Dacheng Tao",
        venue: "International Conference on Computational Linguistics (COLING 2022), 2022",
        tags: ["CCF-B"],
        selected: false,
        links: [["Paper", "https://aclanthology.org/2022.coling-1.581.pdf"], ["ArXiv", "https://arxiv.org/pdf/2204.07832.pdf"], ["Code", "https://github.com/wangbing1416/C3DA"]]
    }
];

const _jour = [
    {
        title: "Detecting Misinformation by Uncovering Commonsense Conflicts with LLM Workflows",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Changchun Li, Bingrui Zhao, Renchu Guan, Lin Yuanbo Wu, Jungong Han",
        venue: "IEEE Transactions on Knowledge and Data Engineering (TKDE), 2026 (IF=10.4)",
        tags: ["CCF-A", "SCI-I"],
        selected: true,
        links: [["Paper", "https://doi.org/10.1109/TKDE.2025.3650588"]]
    },
    {
        title: "Harmful Visual Content Manipulation Matters in Misinformation Detection Under Multimedia Scenarios",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Changchun Li, Jinjin Chi, Tianze Li, Renchu Guan, Shengsheng Wang",
        venue: "IEEE Transactions on Multimedia (TMM), 2026 (IF=9.7)",
        tags: ["CCF-A", "SCI-I"],
        selected: false,
        links: [["Paper", "https://ieeexplore.ieee.org/document/11494672"]]
    },
    {
        title: "Geo-textual Rumor Detection in Location-based Social Media by Decomposing Spatial Subspaces",
        authors: "Chunyang Jiang, <span class=\"font-medium text-accent\">Bing Wang*</span>, Jianfeng Qu*, Ximing Li",
        venue: "GeoInformatica, 2026 (IF=2.6)",
        tags: ["CCF-B", "SCI-III"],
        selected: false,
        links: [["Paper", "https://link.springer.com/article/10.1007/s10707-026-00579-x"],
               ["Code", "https://github.com/wangbing1416/DOSEG"]]
    },
    {
        title: "Weakly-supervised Learning with Partial Multi-Labels by Leveraging Dual Label Correlation Perspectives",
        authors: "Ximing Li, Yuanchao Dai, <span class=\"font-medium text-accent\">Bing Wang</span>, Changchun Li*, Renchu Guan, Fangming Gu, Jihong Ouyang",
        venue: "ACM Transactions on Knowledge Discovery from Data (TKDD), 2026 (IF=6.9)",
        tags: ["CCF-B", "SCI-III"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1145/3841466"]]
    },
    {
        title: "Bidirectional Propagation of Hierarchy-specific Features for Hierarchical Text Classification",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Zhengnan Zhang, Bo Fu, Wenting Wang, Jihong Ouyang",
        venue: "IEEE Transactions on Audio, Speech, and Language Processing (TASLP), 2025 (IF=5.1)",
        tags: ["THU-A", "CCF-B", "SCI-I"],
        selected: false,
        links: [["Paper", "https://doi.org/10.1109/TASLPRO.2025.3623873"], ["Code", "https://github.com/wangbing1416/BPHFHTC"]]
    },
    {
        title: "Escaping the Neutralization Effect of Modality Features Fusion in Multimodal Fake News Detection",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Changchun Li, Shengsheng Wang*, Wanfu Gao",
        venue: "Information Fusion, 2024 (IF=18.6)",
        tags: ["SCI-I"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/pii/S1566253524002781"], ["Code", "https://github.com/wangbing1416/MINER-UVS"]]
    },
    {
        title: "Unsupervised Sentence Representation Learning with Frequency-induced Adversarial Tuning and Incomplete Sentence Filtering",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*, Zhiyao Yang, Yuanyuan Guan, Jiayin Li, Shengsheng Wang*",
        venue: "Neural Networks, 2024 (IF=7.8)",
        tags: ["CCF-B", "SCI-I"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/pii/S0893608024002399"], ["ArXiv", "https://arxiv.org/pdf/2305.08655.pdf"], ["Code", "https://github.com/wangbing1416/SLT-FAI"]]
    },
    {
        title: "Aspect-based Sentiment Classification with Aspect-specific Hypergraph Attention Networks",
        authors: "Jihong Ouyang, Chang Xuan, <span class=\"font-medium text-accent\">Bing Wang</span>, Zhiyao Yang*",
        venue: "Expert Systems with Applications, 2024 (IF=8.5)",
        tags: ["CCF-C", "SCI-I"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/abs/pii/S095741742400277X"]]
    },
    {
        title: "Improving Extractive Summarization with Semantic Enhancement through Topic-Injection based BERT Model",
        authors: "Yiming Wang, Jindong Zhang*, Zhiyao Yang, <span class=\"font-medium text-accent\">Bing Wang</span>, Jingyi Jin, Yitong Liu",
        venue: "Information Processing & Management, 2024 (IF=8.6)",
        tags: ["CCF-B", "SCI-I"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/abs/pii/S0306457324000372"]]
    },
    {
        title: "Graph-based Text Classification by Contrastive Learning with Text-level Graph Augmentation",
        authors: "Ximing Li, <span class=\"font-medium text-accent\">Bing Wang</span>, Yang Wang*, Meng Wang",
        venue: "ACM Transactions on Knowledge Discovery from Data (TKDD), 2024 (IF=4.3)",
        tags: ["CCF-B", "SCI-III"],
        selected: false,
        links: [["Paper", "https://dl.acm.org/doi/10.1145/3638353"], ["Code", "https://github.com/wangbing1416/TGNCL"]]
    },
    {
        title: "Pseudo Dense Counterfactual Augmentation for Aspect-Based Sentiment Analysis",
        authors: "Jihong Ouyang, Shi Feng, <span class=\"font-medium text-accent\">Bing Wang</span>*, Zhiyao Yang",
        venue: "Neurocomputing, 2023 (IF=6.0)",
        tags: ["CCF-C", "SCI-II"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/pii/S092523122300992X"]]
    },
    {
        title: "Supervised Contrastive Learning with Corrected Labels for Noisy Label Learning",
        authors: "Jihong Ouyang, Chenyang Lu, <span class=\"font-medium text-accent\">Bing Wang</span>, Changchun Li*",
        venue: "Applied Intelligence, 2023 (IF=5.3)",
        tags: ["CCF-C", "SCI-II"],
        selected: false,
        links: [["Paper", "https://link.springer.com/article/10.1007/s10489-023-05018-0"], ["Code", "https://github.com/ChenyangLu922/SCL2"]]
    },
    {
        title: "S3MAP: Semisupervised Aspect-based Sentiment Analysis with Masked Aspect Prediction",
        authors: "Zhiyao Yang, <span class=\"font-medium text-accent\">Bing Wang</span>†, Ximing Li*, Wenting Wang, Jihong Ouyang",
        venue: "Knowledge-Based Systems, 2023 (IF=8.8)",
        tags: ["CCF-C", "SCI-I"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/pii/S0950705123002630"]]
    },
    {
        title: "Deep Transition Network with Gating Mechanism for Multivariate Time Series Forecasting",
        authors: "Yimeng Wang, Shi Feng, <span class=\"font-medium text-accent\">Bing Wang</span>, Jihong Ouyang*",
        venue: "Applied Intelligence, 2023 (IF=5.3)",
        tags: ["CCF-C", "SCI-II"],
        selected: false,
        links: [["Paper", "https://link.springer.com/article/10.1007/s10489-023-04503-w"]]
    },
    {
        title: "Weakly Supervised Prototype Topic Model with Discriminative Seed Words: Modifying the Category Prior by Self-exploring Supervised Signals",
        authors: "Ximing Li, <span class=\"font-medium text-accent\">Bing Wang</span>, Yue Wang, Jihong Ouyang, Harish Garg, Dang NH Thanh*",
        venue: "Soft Computing, 2023 (IF=4.1)",
        tags: ["CCF-C", "SCI-III"],
        selected: false,
        links: [["Paper", "https://link.springer.com/article/10.1007/s00500-022-07771-9"], ["ArXiv", "https://arxiv.org/pdf/2112.03009.pdf"]]
    },
    {
        title: "Aspect-based Sentiment Analysis with Attention-assisted Graph and Variational Sentence Representation",
        authors: "Shi Feng, <span class=\"font-medium text-accent\">Bing Wang</span>, Zhiyao Yang, Jihong Ouyang*",
        venue: "Knowledge-Based Systems, 2022 (IF=8.8)",
        tags: ["CCF-C", "SCI-I"],
        selected: false,
        links: [["Paper", "https://www.sciencedirect.com/science/article/abs/pii/S0950705122010681"], ["Code", "https://github.com/wangbing1416/VAGR"]]
    },
    {
        title: "Learning with Partial Multi-labeled Data by Leveraging Low-rank Constraint and Decomposition",
        authors: "Ying Wang, Yuanyuan Guan, <span class=\"font-medium text-accent\">Bing Wang</span>, Ximing Li*",
        venue: "Applied Intelligence, 2022 (IF=5.3)",
        tags: ["CCF-C", "SCI-II"],
        selected: false,
        links: [["Paper", "https://link.springer.com/article/10.1007/s10489-022-03989-0"]]
    }
];

const _prep = [
    {
        title: "MineralExp: Benchmarking LLM Agents for Experimental Design in Real-World Mineral Exploration",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Mingyang Wang, Yuanhang Mi, Yue Xu, Kaibo Su, Li'ang Xiao, Chunguo Wu, Changchun Li, Ximing Li, Kun-Feng Qiu, Bo Yang",
        venue: "arXiv:2611.17931, 2026",
        tags: [],
        selected: false,
        links: [["Paper", "https://arxiv.org/abs/2611.17931"], ["Code", "https://github.com/wangbing1416/MineralExp"], ["Project", "./projects/mineralexp/index.html"]]
    },
    {
        title: "Backtracking When It Strays: Mitigating Dual Exposure Biases in LLM Reasoning Distillation",
        authors: "<span class=\"font-medium text-accent\">Bing Wang</span>, Shaotian Yan, Chen Shen*, Sinan Fan, Ximing Li*, Rui Miao, Xiaosong Yuan, Zhanming Shen, Jieping Ye",
        venue: "arXiv:2605.19433, 2026",
        tags: [],
        selected: false,
        links: [["Paper", "https://arxiv.org/abs/2605.19433"], ["Code", "https://github.com/wangbing1416/MOTAB"]]
    },
    // {
    //     title: "Prefix Teach, Suffix Fade: Local Teachability Collapse in Strong-to-Weak On-policy Distillation",
    //     authors: "Kaiyuan Liu, Ziyuan Zhuang, Yang Bai, <span class=\"font-medium text-accent\">Bing Wang</span>, Rongxiang Weng*, Jieping Ye",
    //     venue: "arXiv:2605.13643, 2026",
    //     tags: [],
    //     selected: false,
    //     links: [["Paper", "https://arxiv.org/abs/2605.13643"]]
    // },
    {
        title: "Distribution-Aligned Sequence Distillation for Superior Long-CoT Reasoning",
        authors: "Shaotian Yan, Kaiyuan Liu, Chen Shen*, <span class=\"font-medium text-accent\">Bing Wang</span>, Sinan Fan, Jun Zhang, Yue Wu, Zheng Wang, Jieping Ye",
        venue: "Technical Report, arXiv:2601.09088, 2026",
        tags: [],
        selected: false,
        links: [["Paper", "https://arxiv.org/abs/2601.09088"], ["Code", "https://github.com/D2I-ai/dasd-thinking"], ["Project Collection", "https://huggingface.co/collections/Alibaba-Apsara/dasd-thinking"]]
    }
];

function paperAnchor(title) {
    return "paper-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}
