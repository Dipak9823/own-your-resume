import { useAppDispatch, useAppSelector } from "../../store/root";
import DivInput from "../../common/inputField/divInput";
import "./achievements.css";
import { Title } from "../../common/title";
import {
  addAchievement,
  removeAchievement,
  updateAchievementField,
} from "../../store/achievements/achievementsSlice";
import { resumeFieldLimits } from "../../validation/resume";
import AddProjectButton from "../../common/addButton";
import DeleteProjectButton from "../../common/deleteButton";

export type AchievementsDataType = {
  id: string;
  title: string;
  organisationName: string;
};

type Props = {
  editable?: boolean;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
};

const Achievement: React.FC<Props> = ({
  editable = false,
  startIndex = 0,
  endIndex,
  showTitle = true,
}) => {
  const dispatch = useAppDispatch();
  const achievements = useAppSelector((state) => state.achievements);

  const addAchievements = () => {
    dispatch(addAchievement());
  };

  const handleOnAchievementsChange = (
    index: number,
    key: keyof AchievementsDataType,
    value: string,
  ) => {
    dispatch(updateAchievementField({ index, field: key, value }));
  };

  const deleteAchievements = (index: number) => {
    if (achievements.length > 1) {
      dispatch(removeAchievement(index));
    }
  };

  return (
    <div className="achievements">
      {!editable && showTitle && <Title titleName="Achievements" />}
      <div className="add-button">
        {editable && (
          <AddProjectButton
            label="Add Achievement"
            handleAdd={addAchievements}
          />
        )}
      </div>
      <div className="achievement-details">
        {achievements
          .slice(startIndex, endIndex)
          .map((achievement, visibleIndex) => {
            const index = startIndex + visibleIndex;

            return (
              <div className="achievement-item" key={achievement.id}>
                {editable && (
                  <div className="delete-button">
                    <DeleteProjectButton
                      handleDelete={() => deleteAchievements(index)}
                    />
                  </div>
                )}
                {editable ? (
                  <DivInput
                    placeholder=""
                    label="Achievement Name"
                    value={achievement.title}
                    maxLength={resumeFieldLimits.achievements.title}
                    onChange={(value) =>
                      handleOnAchievementsChange(index, "title", value)
                    }
                    // fontSize="22px"
                    // fontWeight="bold"
                  />
                ) : (
                  <span
                    className="achievement-placeholder title"
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      display: "block",
                    }}
                  >
                    {achievement.title || "Achievement Title"}
                  </span>
                )}

                {editable ? (
                  <DivInput
                    placeholder=""
                    label="Organization Name"
                    value={achievement.organisationName}
                    maxLength={resumeFieldLimits.achievements.organisationName}
                    onChange={(value) =>
                      handleOnAchievementsChange(
                        index,
                        "organisationName",
                        value,
                      )
                    }
                  />
                ) : (
                  <span
                    className="achievement-placeholder organisation"
                    style={{ display: "block" }}
                  >
                    {achievement.organisationName || "Organization Name"}
                  </span>
                )}

              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Achievement;
