import Setting from "./setting.model.js";
import ApiError from "../../utils/ApiError.js";

export const getOrCreateSettingService = async () => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create({});
  }

  return settings;
};

export const updateSettingService = async (payload) => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create({});
  }

  const updatedSettings = await Setting.findByIdAndUpdate(
    settings._id,
    payload,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updatedSettings) {
    throw new ApiError(404, "Settings not found");
  }

  return updatedSettings;
};