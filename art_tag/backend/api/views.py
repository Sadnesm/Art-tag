from rest_framework import viewsets, filters
from .models import ImagePost, Tag
from .serializers import ImagePostSerializer, TagSerializer

class ImagePostViewSet(viewsets.ModelViewSet):
    queryset = ImagePost.objects.all().order_by('-created_at')
    serializer_class = ImagePostSerializer

    def get_queryset(self):
        queryset = ImagePost.objects.all().order_by('-created_at')
        tags_param = self.request.query_params.get('tags')
        if tags_param:
            tag_list = tags_param.split(',')
            for tag in tag_list:
                queryset = queryset.filter(tags__name=tag.strip().lower())
        return queryset

class TagViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer