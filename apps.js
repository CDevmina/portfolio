/* Shared data for the scroll-video concepts. notes: [time 0..1 in the clip, title, body].
   code (Director's cut only): [time, file, text, [first line, last line] to highlight]. */
window.APPS=[
 {id:'frontrow',n:'Front Row',h:'Seats that update live.',c:'#f5c04a',bg:'#120818',
  url:'icy-ground-0b3348300.3.azurestaticapps.net',
  s:'React, Express, Socket.io, Redis, MongoDB, Azure',
  notes:[[0,'Log in as the demo user.','No sign-up needed to try it.'],[.25,'Pick a film and a showtime.','Everything comes from an Express API described in OpenAPI 3.0.'],[.66,'Seats lock for everyone.','The API holds them in Redis for 10 minutes and pushes the change over Socket.io.']],
  code:[[0,'backend/src/utils/redisService.js',`const LOCK_DURATION = 600; // seconds

async createSession(sessionData) {
    // Lock seats in Redis
    for (const seat of sessionData.selectedSeats) {
        const lockKey = \`lock_\${sessionData.showtimeId}_\${seat}\`;
        const isLocked = await redisClient.get(lockKey);

        if (isLocked) {
            throw new Error(\`Seat \${seat} is already locked\`);
        }

        await redisClient.setEx(lockKey, LOCK_DURATION, sessionId);
    }

    // Broadcast seat lock to other users
    const io = getSocketIO();
    io.to(\`showtime-\${sessionData.showtimeId}\`).emit('seats-locked', {
        seats: sessionData.selectedSeats,
        sessionId
    });
}`,[0,0]],[.66,null,null,[5,13]],[.8,null,null,[16,20]]],
  l:[['Open Front Row','https://icy-ground-0b3348300.3.azurestaticapps.net']]},
 {id:'docchat',n:'Doc chat',h:'Answers with receipts.',c:'#8be0a0',bg:'#06110a',
  url:'doc-chat-black.vercel.app',
  s:'Next.js 16, Claude API with citations, BM25 search, streaming',
  notes:[[0,'Five support documents, one question box.','Ask in plain words, or pick a suggested question.'],[.32,'Every answer is built from these.','It searches the documents with BM25 and answers only from what it finds.'],[.62,'Each claim points at a sentence.','Click a number in an answer and the source opens right here, highlighted.']],
  code:[[0,'lib/prompt.ts',`/** The last user turn carries the passages as citable documents. */
export function buildMessages(history, passages) {
  const earlier = history.slice(0, -1).map((t) => ({ role: t.role, content: t.content }));
  const question = history[history.length - 1];
  const documents = passages.map((p) => ({
    type: "document",
    source: { type: "text", media_type: "text/plain", data: p.text },
    title: \`\${p.docTitle}: \${p.heading}\`,
    citations: { enabled: true },
  }));
  return [
    ...earlier,
    {
      role: "user",
      content: [
        ...documents,
        { type: "text", text: question.content },
      ],
    },
  ];
}`,[1,2]],[.32,null,null,[5,10]],[.62,null,null,[9,9]]],
  l:[['Open doc chat','https://doc-chat-black.vercel.app']]},
 {id:'tapiro',n:'Tapiro',h:'A shop that sorts itself.',c:'#4fd1c5',bg:'#04110f',
  url:'black-coast-091610900.5.azurestaticapps.net',
  s:'React, Express, FastAPI, Sentence Transformers, MongoDB, Redis, Auth0, Azure',
  notes:[[0,'A shopper browses Mercato.','Mercato is a demo shop wired to the Tapiro API.'],[.2,'Six months of shopping, in one click.','Purchases and searches go to Tapiro with the store\'s API key.'],[.5,'The shop re-sorts itself.','An ML service scores categories with sentence embeddings.'],[.68,'The shopper can see it all.','The Tapiro panel shows every score the shop was given.']],
  code:[[0,'ml-service/app/services/taxonomyService.py',`async def match_category(self, query_text):
    """Match a search query to most relevant category using embeddings"""
    cached_result = await get_cache_json(cache_key)
    if cached_result:
        return cached_result

    query_embedding = self.embedding_model.encode(query_text)

    best_score = -1
    best_category = None
    for category_id, category_embedding in self.category_embeddings.items():
        # Compute cosine similarity
        similarity = np.dot(query_embedding, category_embedding) / (
            np.linalg.norm(query_embedding) * np.linalg.norm(category_embedding))
        if similarity > best_score:
            best_score = similarity
            best_category = category_id

    return {"category": best_category, "score": float(best_score),
            "threshold_met": bool(best_score > 0.2)}`,[0,0]],[.2,null,null,[1,7]],[.5,null,null,[9,17]],[.68,null,null,[19,20]]],
  l:[['Open Tapiro','https://black-coast-091610900.5.azurestaticapps.net'],['Open the shop','https://witty-smoke-02de6bd00.6.azurestaticapps.net']]},
 {id:'gatehouse',n:'Gatehouse',h:'Sign-in that holds up.',c:'#7c95ff',bg:'#060a1c',
  url:'gatehouse-nextjs.vercel.app',
  s:'Next.js 16, Auth.js v5, Google OAuth, Vercel',
  notes:[[0,'Sign in with Google, see what you get.','Auth.js with PKCE and state checks. Unverified emails are refused.'],[.25,'Five steps between the click and the dashboard.','Each one explained, with the file it lives in.'],[.62,'No session, no admin page.','/admin sends signed-out visitors to sign in. Members get a real 403.']],
  code:[[0,'src/lib/session.ts',`import "server-only";
import { forbidden, redirect } from "next/navigation";

/** Returns the session or sends the visitor to sign in. */
export async function requireSession(from: string) {
  const session = await getSession();
  if (!session?.user) redirect(\`/signin?callbackUrl=\${encodeURIComponent(from)}\`);
  return session;
}

/** Like requireSession, but renders the 403 page when the role doesn't match. */
export async function requireRole(role: Role, from: string) {
  const session = await requireSession(from);
  if (session.user.role !== role) forbidden();
  return session;
}`,[0,0]],[.25,null,null,[5,9]],[.62,null,null,[12,16]]],
  l:[['Open Gatehouse','https://gatehouse-nextjs.vercel.app']]},
 {id:'slotted',n:'Slotted',h:'An AI-built app, rebuilt.',c:'#ff9a6b',bg:'#160b06',
  url:'slotted-studio.vercel.app',
  s:'Next.js 16, Auth.js, Drizzle, Postgres',
  notes:[[0,'Before: it looks finished.','Built the way AI app builders build it.'],[.22,'But /admin opens for anyone.','The role lived in localStorage, and passwords sat in the bundle.'],[.45,'After: rebuilt properly.','Roles come from Postgres on every request, and classes never oversell.'],[.68,'Every fix, written down.','What was wrong, how to reproduce it, and the code that fixes it.']],
  code:[[0,'before/src/App.tsx',`{/* only show admin link to admins */}
{user?.role === 'admin' && <Link to="/admin">Admin</Link>}

<Route path="/admin" element={<Admin />} />`,[0,0]],[.22,null,null,[1,4]],[.45,'after/src/lib/dal.ts',`// The one place that answers "who is this?". It trusts only the signed session
// cookie for the id, and the database for everything else.
export const getCurrentUser = cache(async () => {
  const session = await auth()
  const id = session?.user?.id
  if (!id) return null
  const [user] = await db.select().from(users).where(eq(users.id, id))
  return user ?? null
})

export async function requireRole(...roles: Role[]) {
  const user = await requireUser()
  if (!roles.includes(user.role)) redirect('/no-access')
  return user
}`,[3,8]],[.68,null,null,[11,15]]],
  l:[['Open the rebuilt app','https://slotted-studio.vercel.app'],['See the before','https://slotted-before.vercel.app']]},
 {id:'authflow',n:'authflow-lab',h:'Every request of a login.',c:'#c3a6ff',bg:'#0c0a1c',
  url:'authflow-lab…azurecontainerapps.io',
  s:'Spring Boot 3.5, Java 21, Asgardeo, Keycloak, Azure',
  notes:[[0,'Eleven requests make one login.','OAuth 2.0 with PKCE, drawn as a sequence diagram.'],[.3,'Step through each one.','Click any arrow to see what was sent and why.'],[.75,'Tokens come back.','ID and access token, decoded claim by claim on the next page.']],
  code:[[0,'config/SecurityConfig.java',`.oauth2Login(login -> login
    .authorizationEndpoint(ep -> ep.authorizationRequestResolver(pkceResolver(registrations))))
.logout(logout -> logout.logoutSuccessHandler(providerLogout(registrations)));

/**
 * Spring only adds PKCE on its own for public clients. Asgardeo's web app is a confidential
 * client (it has a secret), so PKCE is switched on here for every registration.
 */
private DefaultOAuth2AuthorizationRequestResolver pkceResolver(ClientRegistrationRepository registrations) {
    var resolver = new DefaultOAuth2AuthorizationRequestResolver(registrations,
        OAuth2AuthorizationRequestRedirectFilter.DEFAULT_AUTHORIZATION_REQUEST_BASE_URI);
    resolver.setAuthorizationRequestCustomizer(OAuth2AuthorizationRequestCustomizers.withPkce());
    return resolver;
}`,[1,2]],[.3,null,null,[5,12]],[.75,null,null,[3,3]]],
  l:[['Open authflow-lab','https://authflow-lab.victoriousisland-2e8537b5.southeastasia.azurecontainerapps.io']]},
];
/* Each recording is a sequence of WebP frames drawn on a canvas, shipped as 4 JSON packs per app.
   Pack k holds frames k, k+4, k+8 and so on, so the first pack alone covers the whole clip and the
   others fill in between. Scrolling always draws the nearest frame that has arrived, so the
   picture keeps moving while the rest loads. Nothing ever waits on a video seek.
   Only the three most recently watched clips stay in memory. */
window.CLIPV={"docchat": "7802cc24", "frontrow": "20b09f93", "login": "06c81bc4", "nought": "7476dbf9", "slotted": "5dd3374e", "tapiro": "3ed14517"};
window.FRAMES={"docchat": 150, "frontrow": 150, "login": 232, "nought": 150, "slotted": 150, "tapiro": 150};
window.loadClip=(()=>{const ORDER=[0,2,1,3],KEEP=3,clips={};let queue=[],busy=0;
  async function pack(c,k){const j=await (await fetch(`seq/${c.id}-${k}.json?v=${CLIPV[c.id]}`)).json();
    await Promise.all(j.frames.map((b64,r)=>{const i=j.first+r*j.step,img=new Image();img.src='data:image/webp;base64,'+b64;
      return img.decode().then(()=>{if(c.gone)return;c.imgs[i]=img;c.got++;c.pct=c.got/c.n;c.last=-1})}))}
  function pump(){while(busy<2&&queue.length){const [c,k]=queue.shift();if(c.gone)continue;busy++;
    pack(c,k).catch(()=>{c.err=true}).finally(()=>{busy--;if(c.got===c.n)c.ready=true;pump()})}}
  function evict(){const live=Object.values(clips).sort((a,b)=>b.used-a.used);
    for(const c of live.slice(KEEP)){c.gone=true;delete clips[c.id];queue=queue.filter(q=>q[0]!==c)}}
  return(id,cv)=>{const old=clips[id];if(old)return old;const n=FRAMES[id];
    const c={id,n,imgs:new Array(n),got:0,pct:0,ready:false,last:-1,used:performance.now(),cv,ctx:cv.getContext('2d',{alpha:false})};clips[id]=c;
    // the clip the visitor is looking at goes to the front of the line
    queue=ORDER.map(k=>[c,k]).concat(queue);evict();pump();
    const p=new Image();p.src=`vid/${id}.webp?v=${CLIPV[id]}`;p.decode().then(()=>{if(c.last<0)c.ctx.drawImage(p,0,0,cv.width,cv.height)},()=>{});return c}})();
window.seekTo=(cv,c,f)=>{c.used=performance.now();const want=Math.round(Math.min(1,Math.max(0,f))*(c.n-1));let best=-1;
  for(let d=0;d<c.n;d++){if(c.imgs[want-d]){best=want-d;break}if(c.imgs[want+d]){best=want+d;break}}
  if(best<0||best===c.last)return;c.last=best;c.ctx.drawImage(c.imgs[best],0,0,cv.width,cv.height)};
