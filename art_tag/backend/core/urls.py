from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.views.generic import TemplateView
from django.views.static import serve
from rest_framework.routers import DefaultRouter
from api.views import ImagePostViewSet, TagViewSet
import os

router = DefaultRouter()
router.register(r'images', ImagePostViewSet)
router.register(r'tags', TagViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),

    re_path(r'^media/(?P<path>.*)$', serve, {'document_root': settings.MEDIA_ROOT}),
    
    re_path(r'^.*$', TemplateView.as_view(template_name='index.html')),
]