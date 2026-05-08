from django.urls import path
from . import views
# from .views import redirect_home

app_name = 'users'
urlpatterns = [
    # users views
    # path('', views.home, name="home"),
    path('register', views.register, name="register"),
    path('profile/<str:username>', views.profile, name="profile"),
    path('login', views.login_user, name="login"),
    path('logout', views.logout_user, name='logout'),
]
