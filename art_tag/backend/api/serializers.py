from rest_framework import serializers
from .models import ImagePost, Tag

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name']

class ImagePostSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    tag_names = serializers.ListField(
        child=serializers.CharField(), write_only=True, required=False
    )
    image = serializers.ImageField(use_url=True)

    class Meta:
        model = ImagePost
        fields = ['id', 'image', 'title', 'tags', 'tag_names', 'created_at']

    def create(self, validated_data):
        tag_names = validated_data.pop('tag_names', [])
        instance = ImagePost.objects.create(**validated_data)
        for name in tag_names:
            tag, _ = Tag.objects.get_or_create(name=name.strip().lower())
            instance.tags.add(tag)
        return instance