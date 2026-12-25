import {
  MdCategory,
  MdDashboard,
  MdFactCheck,
  MdGroup,
  MdInventory2,
  MdLocalShipping,
  MdMenuBook,
  MdMonitorHeart,
  MdPayments,
  MdPerson,
  MdReceipt,
  MdStorefront,
  MdTableRestaurant,
} from "react-icons/md";

const Groups = [
  {
    name: "Overview",
    pages: [
      { name: "Dashboard", icon: MdDashboard },
      { name: "Orders", icon: MdReceipt },
      { name: "Payments", icon: MdPayments },
    ],
  },
  {
    name: "Management",
    pages: [
      { name: "Bartenders", icon: MdGroup },
      { name: "Items", icon: MdMenuBook },
      { name: "Categories", icon: MdCategory },
      { name: "Tables", icon: MdTableRestaurant },
    ],
  },
  {
    name: "Inventory",
    pages: [
      { name: "Stock", icon: MdInventory2 },
      { name: "Deliveries", icon: MdLocalShipping },
      { name: "Suppliers", icon: MdStorefront },
      { name: "Counts", icon: MdFactCheck },
    ],
  },
  {
    name: "System",
    pages: [
      { name: "Health", icon: MdMonitorHeart },
      { name: "Account", icon: MdPerson },
    ],
  },
];

function AdminNav() {
  return (
    <div className="border-r border-app-line text-[14.5px]">
      {Groups.map((group, index) => (
        <div
          key={group.name}
          className={index ? "mt-3 border-t border-app-line" : ""}
        >
          <p className="px-[11px] pt-[13px] pb-1.5 text-[12px] font-medium">
            {group.name}
          </p>
          {group.pages.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className={`flex h-[35.6px] items-center gap-3 border-r-2 pl-3.5 ${
                name === "Dashboard"
                  ? "border-app-main bg-app-pick"
                  : "border-transparent"
              }`}
            >
              <Icon size={20} aria-hidden="true" className="text-app-soft" />
              {name}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default AdminNav;
