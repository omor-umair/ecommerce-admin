import stats from "../data/dashboard-stats.json";

// ডাটাবেজের মতো একটু দেরি করানো, যাতে লোডিং বোঝা যায়
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function getDashboardStats() {
  await delay(100);

  // সিকিউরিটি: এখানে শুধু অনুমোদিত ফিল্ডগুলোই ফেরত দিচ্ছি
  // পরে Prisma থেকে আনলেও এই একই ফরম্যাটে ফেরত দিবো
  return stats.map((item) => ({
    id: item.id,
    title: item.title,
    value: Number(item.value) || 0,
    format: item.format,
    change: Number(item.change) || 0,
    trend: item.trend,
    subtitle: item.subtitle,
    icon: item.icon,
    group: item.group,
    isAlert: Boolean(item.isAlert),
  }));
}