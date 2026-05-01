import { ApplicationStatus } from "@/types/application";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/use-language";

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { t } = useLanguage();

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case "Kabul edildi":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-100";
      case "Reddedildi":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 hover:bg-red-100";
      case "Mülakat":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-100";
      case "Beklemede":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500 hover:bg-yellow-100";
      case "Başvuruldu":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-100";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    }
  };

  return (
    <Badge className={`font-normal rounded-md ${getStatusColor(status)}`} variant="outline">
      {t.status[status]}
    </Badge>
  );
}
