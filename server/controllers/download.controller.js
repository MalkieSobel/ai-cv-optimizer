import {
  checkFileExists,
  getFilePath,
  deleteFileAfterDownload
} from "../services/download.service.js";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

// זה מחליף את __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const GENERATED_DIR = path.join(__dirname, "..", "generated");


export function downloadFile(req, res) {
  try {
    // basename() blocks path traversal such as "../../.env"
    const filename = path.basename(req.params.filename ?? "");

    if (!filename) {
      return res.status(400).json({ error: "Filename is required" });
    }

    if (!checkFileExists(filename)) {
      return res.status(404).json({ error: "File not found" });
    }

    const filePath = path.join(GENERATED_DIR, filename);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

    res.sendFile(filePath, (err) => {
      if (err) {
        console.error("Error sending file:", err);
        return;
      }

      deleteFileAfterDownload(filename);
    });

  } catch (err) {
    console.error("Download error:", err);
    res.status(500).json({ error: err.message });
  }
}
