## API Endpoints to integrate
# auth
- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout
# post
- GET /posts?category=&tag=&page=&limit=
- GET /posts/:slug
- POST /posts
- PATCH /posts/:id
- PATCH /posts/:id/publish (admin only)
- DELETE /posts/:id
- GET /posts/
# comment
:postId/comments
- POST /posts/:postId/comments
- PATCH /comments/:id
- DELETE /comments/:id
# category
- GET /categories
- POST /categories (admin)
- PUT /categories/:id 
# admin
(admin)
- DELETE /categories/:id (admin)
- GET /tags
- POST /tags (admin)
- DELETE /tags/:id (admin)

