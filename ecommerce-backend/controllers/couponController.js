const Coupon = require("../models/Coupon");

class CouponController {
  // @route POST /api/coupons
  async createCoupon(req, res) {
    try {
      const { code, discount, discountType, expiryDate, maxUses, minAmount } =
        req.body;

      if (!code || !discount || !expiryDate) {
        return res.status(400).json({
          success: false,
          message: "code, discount and expiryDate are required",
        });
      }

      const existing = await Coupon.findOne({ code: code.toUpperCase() });

      if (existing) {
        return res.status(400).json({
          success: false,
          message: "coupon code already exists",
        });
      }

      const coupon = await Coupon.create({
        code: code.toUpperCase(),
        discount,
        discountType,
        expiryDate,
        maxUses,
        minAmount,
      });

      return res.status(201).json({
        success: true,
        message: "coupon created successfully",
        data: coupon,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while creating coupon",
        error: error.message,
      });
    }
  }

  // @route GET /api/coupons
  async getAllCoupons(req, res) {
    try {
      const coupons = await Coupon.find();

      return res.status(200).json({
        success: true,
        count: coupons.length,
        data: coupons,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching coupons",
        error: error.message,
      });
    }
  }

  // @route GET /api/coupons/:id
  async getCouponById(req, res) {
    try {
      const coupon = await Coupon.findById(req.params.id);

      if (!coupon) {
        return res.status(404).json({
          success: false,
          message: "coupon not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: coupon,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching coupon",
        error: error.message,
      });
    }
  }

  // @route PUT /api/coupons/:id
  async updateCoupon(req, res) {
    try {
      const coupon = await Coupon.findById(req.params.id);

      if (!coupon) {
        return res.status(404).json({
          success: false,
          message: "coupon not found",
        });
      }

      const fields = [
        "discount",
        "discountType",
        "expiryDate",
        "maxUses",
        "minAmount",
        "isActive",
      ];

      fields.forEach((field) => {
        if (req.body[field] !== undefined) {
          coupon[field] = req.body[field];
        }
      });

      if (req.body.code) {
        coupon.code = req.body.code.toUpperCase();
      }

      await coupon.save();

      return res.status(200).json({
        success: true,
        message: "coupon updated successfully",
        data: coupon,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating coupon",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/coupons/:id
  async deleteCoupon(req, res) {
    try {
      const coupon = await Coupon.findById(req.params.id);

      if (!coupon) {
        return res.status(404).json({
          success: false,
          message: "coupon not found",
        });
      }

      await Coupon.findByIdAndDelete(req.params.id);

      return res.status(200).json({
        success: true,
        message: "coupon deleted successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while deleting coupon",
        error: error.message,
      });
    }
  }

  // @route POST /api/coupons/validate
  async validateCoupon(req, res) {
    try {
      const { code } = req.body;

      const coupon = await Coupon.findOne({
        code: code.toUpperCase(),
        isActive: true,
      });

      if (!coupon) {
        return res.status(404).json({
          success: false,
          message: "coupon not found or inactive",
        });
      }

      if (coupon.expiryDate < Date.now()) {
        return res.status(400).json({
          success: false,
          message: "coupon has expired",
        });
      }

      if (coupon.usedCount >= coupon.maxUses) {
        return res.status(400).json({
          success: false,
          message: "coupon usage limit reached",
        });
      }

      return res.status(200).json({
        success: true,
        message: "coupon is valid",
        data: coupon,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while validating coupon",
        error: error.message,
      });
    }
  }
}

module.exports = new CouponController();
