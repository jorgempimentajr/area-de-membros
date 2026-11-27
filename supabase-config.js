/* Conexão com o Supabase da área de membros.
   A chave abaixo é a chave PÚBLICA (anon / publishable): pode ficar no site.
   Ela não dá acesso à lista de alunos: tudo passa pelas funções protegidas do banco. */
window.SUPA = {
  url: 'https://ndtnfivovipyeaczgimz.supabase.co',
  key: 'sb_publishable_PA15_dwDa077qdu9fMonew_gkQlXcLi',
  async rpc(fn, args) {
    const headers = { apikey: this.key, 'Content-Type': 'application/json' };
    if (this.key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + this.key;   // chave anon antiga (JWT)
    const r = await fetch(this.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers, body: JSON.stringify(args || {}) });
    if (!r.ok) throw new Error('Supabase ' + r.status + ': ' + (await r.text()).slice(0, 200));
    const t = await r.text();
    return t ? JSON.parse(t) : null;
  }
};
