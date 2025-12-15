export const validateEvent = (req, res, next) => {
  const { title, event_date } = req.body;

  if (!title || !event_date) {
    return res.status(400).json({
      message: "Title and Event Date are required"
    });
  }

  next();
};
