import { useState } from "react";
import AddDeleteButton from "../../common/addDeleteButton";
import DivInput from "../../common/inputField/divInput";
import "./achievements.css";
import { Title } from "../../common/title";

export type AchievementsDataType = {
  title: string;
  organisationName: string;
};

const Achievement: React.FC = () => {
  const [achievements, setAchievements] = useState<AchievementsDataType[]>([
    {
      title: "",
      organisationName: "",
    },
  ]);

  const addAchievements = () => {
    const newAchievement = {
      title: "",
      organisationName: "",
    };

    const updatedAchievements = [...achievements, newAchievement];
    setAchievements(updatedAchievements);
  };

  const handleOnAchievementsChange = (
    index: number,
    key: keyof AchievementsDataType,
    value: string
  ) => {
    const updatedAchievements = [...achievements];
    updatedAchievements[index][key] = value;
    setAchievements(updatedAchievements);
  };

  const deleteAchievements = (index: number) => {
    if (achievements.length > 1) {
      const updatedAchievements = achievements.filter((_, i) => i !== index);
      setAchievements(updatedAchievements);
    }
  };

  return (
    <div className="achievements">
      <Title titleName="Achievements" />
      <div className="achievement-details">
        {achievements.map((achievement, index) => (
          <div className="achievement-item" key={index}>
            <DivInput
              placeholder="Achievement Name"
              value={achievement.title}
              onChange={() =>
                handleOnAchievementsChange(index, "title", achievement.title)
              }
              fontSize="22px"
              fontWeight="bold"
            />
            <DivInput
              placeholder="Organization Name"
              value={achievement.organisationName}
              onChange={(e) =>
                handleOnAchievementsChange(
                  index,
                  "organisationName",
                  achievement.organisationName
                )
              }
            />
            <AddDeleteButton
              handleAdd={addAchievements}
              handleDelete={() => deleteAchievements(index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievement;
