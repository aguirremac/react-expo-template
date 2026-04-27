export const findServiceProviderIdBySite = (
  type: string,
  serviceProviders: any,
  siteId: string,
) => {
  if (type === "service-provider") {
    const result = serviceProviders.find(
      (item: Record<string, any>) => item.siteId === siteId,
    );
    if (!result?._id) {
      throw new Error("Service provider with siteId ${siteId} not found");
    }
    return result?._id;
  }
  return null;
};

export const statusColor = (status: string) => {
  switch (status) {
    case "To-Do":
      return "black";
    case "In-Progress":
      return "orange";
    case "For Review":
      return "blue";
    case "Completed":
      return "green";
    default:
      return "red";
  }
};

export const getAvatarColor = (name: string = "") => {
  const colors = [
    "#F44336",
    "#E91E63",
    "#9C27B0",
    "#673AB7",
    "#3F51B5",
    "#2196F3",
    "#03A9F4",
    "#009688",
    "#4CAF50",
    "#8BC34A",
    "#FFC107",
    "#FF9800",
    "#FF5722",
  ];

  let hash = 0;

  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

export const computeTotalHours = (
  checkInTs?: string | null,
  checkOutTs?: string | null,
): string => {
  if (!checkInTs || !checkOutTs) return "—";
  const diffMs = new Date(checkOutTs).getTime() - new Date(checkInTs).getTime();
  if (diffMs <= 0) return "—";
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};
