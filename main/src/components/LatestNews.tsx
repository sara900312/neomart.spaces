import newsGaming from "@/assets/news-gaming.jpg";
import newsBeauty from "@/assets/news-beauty.jpg";
import newsPromo from "@/assets/news-promo.jpg";

const posts = [
  {
    image: newsGaming,
    title: "وصول أحدث إكسسوارات الألعاب",
    description: "تعرّف على أحدث سماعات وكيبوردات الألعاب المتوفرة الآن في متجرنا بأسعار تنافسية.",
  },
  {
    image: newsBeauty,
    title: "مجموعة العناية بالبشرة الجديدة",
    description: "أطلقنا مجموعة جديدة من منتجات العناية بالبشرة الطبيعية من أفضل العلامات التجارية.",
  },
  {
    image: newsPromo,
    title: "عروض حصرية لفترة محدودة",
    description: "استمتع بخصومات تصل إلى ٥٠٪ على منتجات مختارة من الإلكترونيات ومستحضرات التجميل.",
  },
];

const LatestNews = () => {
  return (
    <section className="container py-14">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">آخر الأخبار والتحديثات</h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          تابع جديد المنتجات والعروض والتحديثات في NEOMART
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.title}
            className="group rounded-2xl border bg-card overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg mb-2 leading-relaxed">{post.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.description}</p>
              <button className="text-sm font-semibold neomart-logo">
                اقرأ المزيد ←
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default LatestNews;
