import { motion } from "framer-motion";
import { useState } from "react";
import { Tabs, Tab } from "@heroui/react";

import ProfileInfoCard from "../../components/ProfileComponents/ProfileInfoCard/ProfileInfoCard";
import ActiveTariffs from "../../components/ProfileComponents/ActiveTariffs/ActiveTariffs";
import BalanceCard from "../../components/ProfileComponents/BalanceCard/BalanceCard";
import AccountSettingsCard from "../../components/ProfileComponents/AccountSettingsCard/AccountSettingsCard";
import HistoryTab from "../../components/ProfileComponents/HistoryTab/HistoryTab";
import SettingsModal from "../../components/ProfileComponents/SettingsModal/SettingsModal";

export default function Profile() {
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [autoPay, setAutoPay] = useState(true);

  return (
    <motion.div
      className="py-10 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Tabs variant="bordered" radius="lg" className="flex justify-center">
        <Tab title="Профиль">
          <motion.div
            key="profile-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              <ProfileInfoCard />
              <ActiveTariffs />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              <BalanceCard />
              <AccountSettingsCard
                onEdit={() => setIsSettingsModalOpen(true)}
                twoFAEnabled={twoFAEnabled}
                notificationsEnabled={notificationsEnabled}
                autoPay={autoPay}
              />
            </div>
          </motion.div>
        </Tab>

        <Tab title="История">
          <motion.div
            key="history-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <HistoryTab />
          </motion.div>
        </Tab>

        <Tab title="Платежная система">
          <motion.div
            key="payment-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Пока пусто */}
          </motion.div>
        </Tab>
      </Tabs>

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        notificationsEnabled={notificationsEnabled}
        setNotificationsEnabled={setNotificationsEnabled}
        twoFAEnabled={twoFAEnabled}
        setTwoFAEnabled={setTwoFAEnabled}
        autoPay={autoPay}
        setAutoPay={setAutoPay}
      />
    </motion.div>
  );
}
