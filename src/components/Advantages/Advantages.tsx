import { RiSpeedUpFill, RiShieldKeyholeLine, RiMoneyDollarBoxLine  } from "react-icons/ri";
import { MdOutlineHeadsetMic } from "react-icons/md";

const Advantages = () => {
  return (
    <div className="py-10 flex items-center flex-col">
        <h1 className="text-4xl font-bold">Преимущества</h1>
        <div className="mt-16 flex gap-20">
          <div className="flex flex-col items-center gap-3 w-72">
            <RiSpeedUpFill size={70} />
            <span className="text-lg font-medium">
              Высокая скорость интернета
            </span>
            <span className="text-sm font-medium text-center">
              Для работы и отдыха на всех устройствах в доме даже при большой нагрузке
            </span>
          </div>
          <div className="flex flex-col items-center gap-3 w-72">
            <RiShieldKeyholeLine size={70} />
            <span className="text-lg font-medium">
              Надежная защита данных
            </span>
            <span className="text-sm font-medium text-center">
              Для работы и отдыха на всех устройствах в доме даже при большой нагрузке
            </span>
          </div>
          <div className="flex flex-col items-center gap-3 w-72">
            <MdOutlineHeadsetMic size={70} />
            <span className="text-lg font-medium">
              Круглосуточная поддержка
            </span>
            <span className="text-sm font-medium text-center">
              Для работы и отдыха на всех устройствах в доме даже при большой нагрузке
            </span>
          </div>
          <div className="flex flex-col items-center gap-3 w-72">
            <RiMoneyDollarBoxLine size={70} />
            <span className="text-lg font-medium">
              Доступные цены
            </span>
            <span className="text-sm font-medium text-center">
              Для работы и отдыха на всех устройствах в доме даже при большой нагрузке
            </span>
          </div>
        </div>
      </div>
  )
}

export default Advantages