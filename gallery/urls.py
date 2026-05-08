from django.urls import path
from . import views
# from .views import redirect_home

app_name = 'gallery'
urlpatterns = [
    path('', views.home, name="home"),
    path('chat', views.chat, name="chat"),
    path('search_results', views.gallery_search_results, name='search_results'),
    path('delete_shift', views.delete_shift, name='delete_shift'),
    path('list/<str:sort_type>', views.gallery_shift_list, name='galleryShiftList'),
    path('shift/tally_up', views.tally_up, name='tally_up'),
    path('details/<int:shiftId>', views.gallery_shift_detail, name="galleryShiftDetail"),
    path('edit/<int:shiftId>', views.gallery_shift_edit, name="galleryShiftEdit"),
    path('add', views.gallery_shift_add, name="galleryShiftAdd"),
    path('take_shift', views.take_shift, name="take_shift"),
    path('change_role', views.change_role, name="change_role"),
    path('admin', views.admin, name="admin"),
    path('add_comment', views.add_comment, name="add_comment"),
    path('edit_comment', views.edit_comment, name="edit_comment"),
    path('delete_comment', views.delete_comment, name="delete_comment")
    # path('sort', views.sort_list, name="list-sort"),
]
