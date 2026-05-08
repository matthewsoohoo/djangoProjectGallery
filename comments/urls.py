from django.urls import path
from . import views
# from .views import redirect_home

app_name = 'comments'
urlpatterns = [
    # gallery_shift views
    # path('', redirect_home, name='redirect_home'),
    path('add_comment', views.add_comment, name="add_comment"),
]
