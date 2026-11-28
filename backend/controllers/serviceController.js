import Service from '../models/Service.js';
import { INITIAL_SERVICES } from '../services/seedData.js';

export const getAllServices = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { 'subServices.name': { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      query.id = category.toLowerCase();
    }

    let services = await Service.find(query);
    if (services.length === 0 && !search && !category) {
      services = INITIAL_SERVICES;
    }

    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findOne({ id: req.params.id.toLowerCase() });
    if (!service) {
      const fallback = INITIAL_SERVICES.find(s => s.id === req.params.id.toLowerCase());
      if (fallback) {
        return res.status(200).json({ success: true, data: fallback });
      }
      return res.status(404).json({
        success: false,
        message: `Service category '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: service
    });
  } catch (error) {
    next(error);
  }
};
