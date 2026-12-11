// AI, databases/retrieval, and graphics/multimedia from the CCF international venue catalogue, seventh edition (31 March 2026), rank A.
// https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml
const venueFields = [
    {
        name: "Artificial intelligence",
        conferences: [
            ["AAAI", "AAAI Conference on Artificial Intelligence"],
            ["NeurIPS", "Conference on Neural Information Processing Systems"],
            ["ACL", "Annual Meeting of the Association for Computational Linguistics"],
            ["CVPR", "IEEE/CVF Computer Vision and Pattern Recognition Conference"],
            ["ICCV", "International Conference on Computer Vision"],
            ["ICML", "International Conference on Machine Learning"],
            ["ICLR", "International Conference on Learning Representations"],
        ],
        journals: [
            ["AI", "Artificial Intelligence"],
            ["TPAMI", "IEEE Transactions on Pattern Analysis and Machine Intelligence"],
            ["IJCV", "International Journal of Computer Vision"],
            ["JMLR", "Journal of Machine Learning Research"],
        ],
    },
    {
        name: "Databases & retrieval",
        conferences: [
            ["SIGMOD", "ACM SIGMOD Conference"],
            ["KDD", "ACM SIGKDD Conference on Knowledge Discovery and Data Mining"],
            ["ICDE", "IEEE International Conference on Data Engineering"],
            ["SIGIR", "International ACM SIGIR Conference on Research and Development in Information Retrieval"],
            ["VLDB", "International Conference on Very Large Data Bases"],
        ],
        journals: [
            ["TODS", "ACM Transactions on Database Systems"],
            ["TOIS", "ACM Transactions on Information Systems"],
            ["TKDE", "IEEE Transactions on Knowledge and Data Engineering"],
            ["VLDBJ", "The VLDB Journal"],
        ],
    },
    {
        name: "Graphics & multimedia",
        conferences: [
            ["ACM MM", "ACM International Conference on Multimedia"],
            ["SIGGRAPH", "ACM Special Interest Group on Computer Graphics"],
            ["VR", "IEEE Conference on Virtual Reality and 3D User Interfaces"],
            ["IEEE VIS", "IEEE Visualization Conference"],
        ],
        journals: [
            ["TOG", "ACM Transactions on Graphics"],
            ["TIP", "IEEE Transactions on Image Processing"],
            ["TVCG", "IEEE Transactions on Visualization and Computer Graphics"],
            ["TMM", "IEEE Transactions on Multimedia"],
        ],
    },
];
