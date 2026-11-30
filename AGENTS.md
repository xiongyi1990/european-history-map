# European history atlas project facts

## Direction (2026-11-30, overrides older batch instructions below)

Owner decision: the atlas serves public readers of European history (the owner is the reference reader). Success is measured by what a reader can do, not by matrix completeness.

- **Paused:** daily "year × all cores × all cities" matrix batches and the 627-year six-dimension completion definition in `docs/atlas-update-plan.md`. Do not start new such batches. Existing data stays and keeps its evidence rules.
- **Priorities, in order:**
  1. Fast first load: the initial download must not contain every period's data; period data loads on demand. Measure the whole first-view transfer (JS + GeoJSON + terrain tiles), not only JS. Baseline 2026-11-30: JS 8.3 MB raw / 2.2 MB gzip → 3.5 MB / 1.1 MB after splitting; GeoJSON reference layers still ~7 MB.
  2. Read-along entry: pick a book and chapter → map jumps to that year/place and lists the chapter's key places.
  3. Story-first cards: first screen answers "where is it today, who ruled it, what happened"; sources and caveats sit behind an expander. Generic "population/language unknown" caveats appear once site-wide, not on every card.
  4. Modern backbone: readable overviews for 1555, 1648, 1815, 1871, 1914, 1945 before further late-medieval detail.
- Labels on the map must belong to the selected era; never show a place labelled with a far-off event year.
- README is a product page, not a batch log. Batch notes go to `docs/`.
- A future daily task, if restarted, adds read-along bookmarks for a few chapters per run instead of matrix rows.

- This checkout is the actual atlas repository. GitHub: https://github.com/xiongyi1990/european-history-map.
- Existing Sites identity is authoritative in `.openai/hosting.json`. Preserve its public audience and publish updates to the existing site; do not create a replacement site.
- Continue long-running work from `docs/atlas-update-plan.md`, `docs/atlas-review-ledger.json` and the generated `artifacts/europe-atlas/update-progress.json`. Never infer completion from record counts or course links.
- Run `npm run audit:atlas` after history data changes. Its public compact result is `src/europe/atlas-progress-summary.json`; detailed progress is mirrored to `docs/atlas-node-progress.json` for collaborators and the ignored artifact path for local continuation.
- Keep course full text and the supplied PDF out of source and deployment. `course-chapter-ranges.json` stores only chapter numbers and physical page ranges for reference validation.
- Validate changed data and affected interactions with meaningful Vitest tests, regenerate affected geometry, and run `npm run build`. Browser-check changed UI when available, including returned city state and responsive layout where affected.
- Publication is complete only after GitHub push, Sites source preparation/package, native saved version/deployment success and matching live JS/CSS hashes. Record actual version, commit and remaining limits in release checkpoints. Tokens/credentials stay in session memory and hidden stdin, never files or output.
- Historical reading envelopes, source snapshots, title/claim, effective control and community evidence are distinct. Do not copy neighboring years, add race percentages, or call regional context full Europe coverage.


## 2026年11月28日自动续批：巴尔干八核心、沿海与公国

沿用九个1455—1517明确年末节点，新增8核心与19既有城市×9=171条单年说明，另8条地方事件卡。阶段合计38核心、59城与544条模块记录。1455塞尔维亚分层、1463后波斯尼亚两方据点、摩里亚内陆与威尼斯莫东、克鲁亚1466接堡及1478/1479/1501沿海不同交接、1477瓦拉几亚换位、1517摩尔达维亚幼主和1484两港丧失分别核验。1455/1461基利亚驻军民政仍待核，不沿用1453或提前1465。

课程实读206相关物理1759/1760/1761/1764/1765/1766提取文本，只挂1761/1764背景，不宣称本批查看地图图像。独立来源及日期冲突详见docs/early-modern-balkans.md。来源支持的同一控制阶段不当作各年新文书；税册、宗教建筑、拉丁/阿尔巴尼亚语礼仪与斯拉夫文书均标证据年代，不生成种族或母语比例。2107条旧几何按键内容保留，仅加72阅读包络。全部审核仍partial。

下一批优先独立1479、1495、1512、1516、1519世界节点与跨地域联动，再回补其他地方权力及旧/近现代清单。黑塞哥维那、其他阿尔巴尼亚地方领地、达尔马提亚、各河堡驻军、完整实控疆界与居民语言仍有缺口；每日自动更新继续。

本批验证：6个测试文件共35项不同测试通过，含7项组件导航流程；覆盖审计无引用问题。2179个几何有效且互不重叠，2107条旧记录逐项保留。Chrome实际检查1469波斯尼亚/亚伊采归属与返回，390×844检查1477克鲁亚威尼斯阶段及返回；恢复视野并关闭临时页。初次导航超时后绑定同一空白页恢复。未进行全欧视觉或控制台审计。

最终构建通过，仅既有大包体提示；19个新城市锚点逐一核对固定核心内/外分类通过。发布结果另存版本检查点，尚未以部署替代历史审核。


## 2026年11月29日自动续批：独立1479与1495年末

新增1479、1495两个独立38核心矩阵，60城×2=120条城市卡（新增比萨比较）及福尔诺沃战役；原1479斯库台地方条整合入同期城市卡，全库净增120条。阶段11节点、38核心、664条模块记录。阿拉贡继承、条约签订/批准、幼王/摄政/副王、奥洛穆茨两王号、米兰监护/实际权力、那不勒斯城区/两堡、比萨抗争、拉杜此前共治/1495主君及莫斯科共治程序分别核验。没有复制邻年政治矩阵或将共享地理核心标为年度实控。

本批课程实读1762/1763/1764/1834/1836/1837提取文本，挂206和212背景，未查看课程图像或照描疆界；独立正文、文书、研究转引与网页错误边界见docs/early-modern-key-years.md。所有宽域与章节仍partial。下一批优先1512、1516、1519独立节点，再补地方时点与旧/近现代清单；完整实控疆界、各城驻军及居民语言仍未齐。

验证：6个测试文件共39项不同测试通过（含10项组件导航），覆盖审计0引用问题，2255个几何在各节点内部有效不重叠、2179条旧记录逐项保留。构建通过，仅既有大包体提示。新阶段来源列表按URL去重，消除本批发现的重复链接键警告。Chrome实际核对生产构建1495那不勒斯城区/卵堡及返回，390×844核对1479巴塞罗那继承资料及返回；恢复视野并关闭临时页。开发服务首读超时后停止，改用返回200的生产构建预览验收；未进行全欧视觉或控制台审计。


## 2026年11月30日自动续批：1512、1516、1519独立年末

新增三个38格政治矩阵、60城×3=180条、叙利亚/埃及三城×3=9条及拉文纳1512战事，共190条；阿勒颇新代表点，114条固定核心几何，总2369，旧2255按内容保留。阶段14节点、38核心、854模块记录。1512米兰/热那亚城区与法国堡垒、1516母子王号和地方程序、1519帝选/1520王冠/1530帝冠、瑞典摄政/匈牙利幼王等级治理、摩尔达维亚贵族摄政及1516开罗仍马穆鲁克分别核验。

课程实读1810/1811/1815/1835/1836文字并目视1835复合图1519—1555、1526/1556/1555标注，未照描或公开原图。209/212仍partial。来源实际范围、超时/403及书写/税册限制见docs/early-reformation.md。下一批候选1513/1514/1520/1521/1526独立时点；其他地域、完整实控、逐城社群/语言和旧/近现代清单未齐，自动更新继续。

验证：7文件47项不同测试通过，含13导航流程；kind类型修复后相关10项、开罗南北文字修复后5项复验通过；审计0引用问题，所有宽域仍partial。IAB实际检查1516开罗与返回，390×844检查1519法兰克福与返回，恢复视野关闭自建页；未声称全欧视觉/控制台审计。构建及线上发布以本批检查点为准。
