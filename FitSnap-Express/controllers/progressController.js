import Progress from "../models/ProgressModel.js";

/**
 * CREATE progress untuk POST tertentu
 * POST /progress/:postId
 */
export const createProgress = async (req, res) => {
  try {
    const { postId } = req.params;
    const { description } = req.body;
    const userId = req.user.id; // dari auth middleware

    if (!description || !req.file) {
      return res.status(400).json({
        message: "Description dan image wajib diisi",
      });
    }

    const progress = await ProgressModel.create({
      userId,
      postId,
      description,
      imageUrl: req.file.path,
    });

    res.status(201).json({
      message: "Progress berhasil ditambahkan",
      data: progress,
    });
  } catch (error) {
    console.error("CREATE PROGRESS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET semua progress berdasarkan POST
 * GET /progress/post/:postId
 */
export const getProgressByPost = async (req, res) => {
  try {
    const { postId } = req.params;

    const progress = await ProgressModel.find({ postId })
      .populate("userId", "username")
      .sort({ createdAt: -1 });

    res.status(200).json({
      data: progress,
    });
  } catch (error) {
    console.error("GET PROGRESS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * DELETE progress (hanya pemilik)
 * DELETE /progress/:id
 */
export const deleteProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const progress = await ProgressModel.findById(id);

    if (!progress) {
      return res.status(404).json({ message: "Progress tidak ditemukan" });
    }

    if (progress.userId.toString() !== userId) {
      return res.status(403).json({ message: "Akses ditolak" });
    }

    await progress.deleteOne();

    res.status(200).json({ message: "Progress berhasil dihapus" });
  } catch (error) {
    console.error("DELETE PROGRESS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
