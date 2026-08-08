const Label = require("../models/Label");

class LabelController {
  async addLabel(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "Label name is required",
        });
      }

      const label = await Label.create({
        name,
        user: req.user._id,
      });

      return res.status(201).json({
        success: true,
        label,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async editLabel(req, res) {
    try {
      const label = await Label.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!label) {
        return res.status(404).json({
          success: false,
          message: "Label not found",
        });
      }

      if (req.body.name !== undefined) {
        label.name = req.body.name;
      }

      const updatedLabel = await label.save();

      return res.status(200).json({
        success: true,
        label: updatedLabel,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteLabel(req, res) {
    try {
      const label = await Label.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!label) {
        return res.status(404).json({
          success: false,
          message: "Label not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Label deleted",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async listLabels(req, res) {
    try {
      const labels = await Label.find({
        user: req.user._id,
      }).sort({ name: 1 });

      return res.status(200).json({
        success: true,
        count: labels.length,
        labels,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new LabelController();