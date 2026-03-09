exports.createTask = async (req, res) => {
  res.json({
    message: "Task created"
  });
};

exports.getTasks = async (req, res) => {
  res.json({
    message: "Get tasks"
  });
};
