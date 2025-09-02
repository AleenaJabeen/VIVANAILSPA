import React, { useState } from 'react';
import RewardCard from './RewardCard';
import RewardDialog from './RewardDialog';

function RewardsWrapper() {
  const [rewards, setRewards] = useState([
    { id: 1, rewardName: "Free Similiac Polish", rewardPoints: 200 },
    { id: 2, rewardName: "Free Similiac Polish", rewardPoints: 100 },
    { id: 3, rewardName: "Free Similiac Polish", rewardPoints: 100 },
    { id: 4, rewardName: "Free Similiac Polish", rewardPoints: 100 },
    { id: 5, rewardName: "Free Similiac Polish", rewardPoints: 100 },
    { id: 6, rewardName: "Free Similiac Polish", rewardPoints: 100 },
    { id: 7, rewardName: "Free Similiac Polish", rewardPoints: 100 },
    { id: 8, rewardName: "Free Similiac Polish", rewardPoints: 100 },
  ]);

  const [selectedReward, setSelectedReward] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  // Delete handler
  const handleDelete = (id) => {
    setRewards(rewards.filter((reward) => reward.id !== id));
  };

  // Open edit dialog
  const handleEdit = (reward) => {
    setSelectedReward(reward);
    setOpenDialog(true);
  };

  // Save edited reward
  const handleSave = (updatedReward) => {
  setRewards(rewards.map(r => r.id === updatedReward.id ? updatedReward : r));
  setOpenDialog(false);
};

  return (
    <>
      <div className='grid  lg:grid-cols-3 xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-0 py-14'>
        {rewards.map((reward) => (
          <RewardCard
            key={reward.id}
            reward={reward}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {/* Edit Dialog */}
      {openDialog && (
        <><RewardDialog 
        open={openDialog}
        reward={selectedReward}
        onClose={() => setOpenDialog(false)}
        onSave={handleSave}
        />
        </>

      )}
    </>
  );
}

export default RewardsWrapper;
