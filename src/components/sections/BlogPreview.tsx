import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Loader2 } from "lucide-react";
import { wordpressApi } from "@/services/wordpress";
import { Skeleton } from "@/components/ui/skeleton";

export const BlogPreview = () => {
  const { data: posts, isLoading } = useQuery({
    queryKey: ['wordpress-posts-preview'],
    queryFn: () => wordpressApi.getPosts({
      per_page: 3,
    }),
    refetchOnWindowFocus: false,
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, '').substring(0, 120) + '...';
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-blue-800 mb-4">Blog & Actualités</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-blue-600 mt-4 text-lg">Nos dernières publications et témoignages</p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="shadow-lg">
                <Skeleton className="h-48 w-full rounded-t-lg" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {posts?.map((post, index) => {
                const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
                const authorName = post._embedded?.author?.[0]?.name || 'LUCODER';

                return (
                  <Link 
                    key={post.id} 
                    to={`/blog/${post.slug}`}
                    className="animate-fade-in hover-scale"
                    style={{ 
                      animationDelay: `${index * 0.1}s`, 
                      animationFillMode: 'both' 
                    }}
                  >
                    <Card className="h-full shadow-lg border-blue-200 hover:shadow-xl transition-all duration-300">
                      {featuredImage && (
                        <div className="relative h-48 overflow-hidden rounded-t-lg">
                          <img 
                            src={featuredImage} 
                            alt={post.title.rendered}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="text-xl text-blue-700 line-clamp-2">
                          {post.title.rendered}
                        </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-blue-600 mt-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(post.date)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span>{authorName}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-blue-700 leading-relaxed line-clamp-3">
                          {stripHtml(post.excerpt.rendered)}
                        </p>
                        <div className="mt-4 flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                          Lire la suite
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>

            <div className="text-center animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link to="/blog">
                  Voir plus d'articles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
