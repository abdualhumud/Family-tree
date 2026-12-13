'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as d3 from 'd3';
import { familyMembers, FamilyMember } from '@/lib/data';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface TreeNode extends d3.HierarchyPointNode<TreeMember> {}

interface TreeMember {
  id: string;
  name: string;
  nameEn?: string;
  birthYear?: number;
  deathYear?: number;
  city?: string;
  profession?: string;
  parentId?: string;
  generation: number;
  isAlive: boolean;
  gender: 'male' | 'female';
  achievements?: string[];
  bio?: string;
  children?: TreeMember[];
}

interface SelectedMember extends TreeMember {
  x?: number;
  y?: number;
}

const GENDER_COLORS = {
  male:   { fill: 'rgba(26,58,92,0.9)',  stroke: 'rgba(106,176,232,0.7)',  glow: 'rgba(106,176,232,0.4)' },
  female: { fill: 'rgba(93,40,60,0.9)', stroke: 'rgba(220,120,160,0.7)', glow: 'rgba(220,120,160,0.4)' },
};

function buildHierarchy(): TreeMember {
  const root = familyMembers.find(m => m.id === 'root')!;
  function build(member: FamilyMember): TreeMember {
    const kids = familyMembers.filter(m => m.parentId === member.id);
    const result: TreeMember = {
      id: member.id,
      name: member.name,
      nameEn: member.nameEn,
      birthYear: member.birthYear,
      deathYear: member.deathYear,
      city: member.city,
      profession: member.profession,
      parentId: member.parentId,
      generation: member.generation,
      isAlive: member.isAlive,
      gender: member.gender,
      achievements: member.achievements,
      bio: member.bio,
    };
    if (kids.length > 0) result.children = kids.map(build);
    return result;
  }
  return build(root);
}

export default function FamilyTree() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<SelectedMember | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGen, setFilterGen] = useState<number | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [storyMode, setStoryMode] = useState(false);
  const [storyGen, setStoryGen] = useState(1);
  const [stats, setStats] = useState({ total: 0, alive: 0, generations: 5 });
  const [viewMode, setViewMode] = useState<'tree' | 'galaxy'>('tree');

  const drawTree = useCallback(() => {
    if (!svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const W = container.clientWidth;
    const H = container.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    svg.attr('width', W).attr('height', H);

    // Background gradient
    const defs = svg.append('defs');
    const bgGrad = defs.append('radialGradient')
      .attr('id', 'bg-grad')
      .attr('cx', '50%').attr('cy', '40%').attr('r', '60%');
    bgGrad.append('stop').attr('offset', '0%').attr('stop-color', '#1A1614');
    bgGrad.append('stop').attr('offset', '100%').attr('stop-color', '#0D0B09');

    // Glow filter
    const filter = defs.append('filter').attr('id', 'glow');
    filter.append('feGaussianBlur').attr('stdDeviation', '3').attr('result', 'coloredBlur');
    const merge = filter.append('feMerge');
    merge.append('feMergeNode').attr('in', 'coloredBlur');
    merge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Gold glow
    const goldFilter = defs.append('filter').attr('id', 'gold-glow');
    goldFilter.append('feGaussianBlur').attr('stdDeviation', '5').attr('result', 'coloredBlur');
    const mergeGold = goldFilter.append('feMerge');
    mergeGold.append('feMergeNode').attr('in', 'coloredBlur');
    mergeGold.append('feMergeNode').attr('in', 'SourceGraphic');

    svg.append('rect').attr('width', W).attr('height', H).attr('fill', 'url(#bg-grad)');

    // Stars background
    if (viewMode === 'galaxy') {
      const starsG = svg.append('g').attr('class', 'stars');
      for (let i = 0; i < 120; i++) {
        const opacity = Math.random() * 0.5 + 0.1;
        const size = Math.random() * 1.5 + 0.5;
        starsG.append('circle')
          .attr('cx', Math.random() * W)
          .attr('cy', Math.random() * H)
          .attr('r', size)
          .attr('fill', 'white')
          .attr('opacity', opacity);
      }
    }

    // Arabesque pattern overlay
    const patternSize = 60;
    const pattern = defs.append('pattern')
      .attr('id', 'arabesque')
      .attr('x', 0).attr('y', 0)
      .attr('width', patternSize).attr('height', patternSize)
      .attr('patternUnits', 'userSpaceOnUse');

    pattern.append('polygon')
      .attr('points', '30,4 36,14 48,14 39,22 42,34 30,26 18,34 21,22 12,14 24,14')
      .attr('fill', 'none')
      .attr('stroke', 'rgba(var(--nasab-gold-rgb), 0.06)')
      .attr('stroke-width', '0.5');

    svg.append('rect')
      .attr('width', W).attr('height', H)
      .attr('fill', 'url(#arabesque)')
      .attr('opacity', 0.8);

    // Build hierarchy
    const hierarchyData = buildHierarchy();
    const root = d3.hierarchy(hierarchyData);

    const nodeW = 140, nodeH = 100;
    const treeLayout = d3.tree<TreeMember>()
      .nodeSize([nodeW, nodeH])
      .separation((a, b) => a.parent === b.parent ? 1.3 : 1.8);

    treeLayout(root as d3.HierarchyNode<TreeMember>);

    // Main group with zoom/pan
    const g = svg.append('g').attr('class', 'tree-root');

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.2, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform.toString());
      });

    svg.call(zoom);

    // Center the tree
    const nodes = (root as d3.HierarchyPointNode<TreeMember>).descendants();
    const xExtent = d3.extent(nodes, d => (d as TreeNode).x) as [number, number];
    const yExtent = d3.extent(nodes, d => (d as TreeNode).y) as [number, number];
    const spanX = Math.max(1, xExtent[1] - xExtent[0] + 160);
    const spanY = Math.max(1, yExtent[1] - yExtent[0] + 160);
    // Fit the whole tree in view (never zoom in past 1, never smaller than the zoom floor)
    const fit = Math.min(1, (W - 40) / spanX, (H - 120) / spanY);
    // On narrow screens a full fit is unreadable: start at a legible zoom centred on the root, user pans.
    const k = Math.max(W < 600 ? 0.5 : 0.2, fit);
    const rootX = (nodes.find(n => n.depth === 0) as TreeNode | undefined)?.x ?? (xExtent[0] + xExtent[1]) / 2;
    const initX = W / 2 - (W < 600 ? rootX : (xExtent[0] + xExtent[1]) / 2) * k;
    const initY = (W < 600 ? 170 : 70) - yExtent[0] * k; // leave room for the toolbar on phones
    const initTransform = d3.zoomIdentity.translate(initX, initY).scale(k);
    svg.call(zoom.transform, initTransform);

    // Draw links
    const linkG = g.append('g').attr('class', 'links');
    const linkGen = d3.linkVertical<d3.HierarchyPointLink<TreeMember>, d3.HierarchyPointNode<TreeMember>>()
      .x(d => (d as TreeNode).x)
      .y(d => (d as TreeNode).y);

    linkG.selectAll('path.link')
      .data(root.links() as d3.HierarchyPointLink<TreeMember>[])
      .join('path')
      .attr('class', 'link')
      .attr('d', linkGen)
      .attr('fill', 'none')
      .attr('stroke', d => {
        const filterId = filterGen !== null ? filterGen === (d.source as TreeNode).data.generation : true;
        return filterId ? 'rgba(var(--nasab-gold-rgb), 0.35)' : 'rgba(var(--nasab-gold-rgb), 0.08)';
      })
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', function () {
        const len = (this as SVGPathElement).getTotalLength();
        return `${len} ${len}`;
      })
      .attr('stroke-dashoffset', function () {
        return (this as SVGPathElement).getTotalLength();
      })
      .transition().duration(800).delay((_, i) => i * 30)
      .attr('stroke-dashoffset', 0);

    // Draw nodes
    const nodeG = g.append('g').attr('class', 'nodes');

    const nodeGroups = nodeG.selectAll('g.node')
      .data(nodes as TreeNode[])
      .join('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`)
      .attr('cursor', 'pointer')
      .attr('opacity', 0)
      .on('click', (_, d) => {
        setSelected({ ...d.data, x: d.x, y: d.y });
        setHighlightedId(d.data.id);
      });

    nodeGroups.transition().duration(500).delay((_, i) => i * 40).attr('opacity', 1);

    const RADIUS = (d: TreeNode) => {
      if (d.data.id === 'root') return 28;
      if (d.data.generation === 2) return 22;
      if (d.data.generation === 3) return 18;
      return 14;
    };

    // Outer glow ring
    nodeGroups.append('circle')
      .attr('r', d => RADIUS(d) + 8)
      .attr('fill', 'none')
      .attr('stroke', d => GENDER_COLORS[d.data.gender].glow)
      .attr('stroke-width', 1)
      .attr('opacity', 0.4)
      .attr('class', 'glow-ring');

    // Node circle
    nodeGroups.append('circle')
      .attr('r', d => RADIUS(d))
      .attr('fill', d => {
        if (d.data.id === 'root') return 'rgba(139,105,20,0.9)';
        if (!d.data.isAlive) return 'rgba(50,45,40,0.8)';
        return GENDER_COLORS[d.data.gender].fill;
      })
      .attr('stroke', d => {
        if (highlightedId === d.data.id) return '#FFE08A';
        if (d.data.id === 'root') return 'var(--nasab-gold)';
        if (!d.data.isAlive) return 'rgba(100,100,100,0.5)';
        return GENDER_COLORS[d.data.gender].stroke;
      })
      .attr('stroke-width', d => d.data.id === 'root' ? 3 : 2)
      .attr('filter', d => d.data.isAlive ? 'url(#glow)' : 'none')
      .on('mouseover', function (_, d) {
        d3.select(this).transition().duration(200)
          .attr('r', RADIUS(d) + 4)
          .attr('stroke-width', 3);
      })
      .on('mouseout', function (_, d) {
        d3.select(this).transition().duration(200)
          .attr('r', RADIUS(d))
          .attr('stroke-width', d.data.id === 'root' ? 3 : 2);
      });

    // Initial letter inside node
    nodeGroups.append('text')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('fill', d => d.data.isAlive ? '#FAFAF8' : '#9A928A')
      .attr('font-size', d => d.data.id === 'root' ? '14px' : d.data.generation <= 2 ? '12px' : '10px')
      .attr('font-weight', '700')
      .attr('font-family', 'IBM Plex Sans Arabic, sans-serif')
      .attr('pointer-events', 'none')
      .text(d => d.data.name.charAt(0));

    // Name label below node
    nodeGroups.append('text')
      .attr('y', d => RADIUS(d) + 14)
      .attr('text-anchor', 'middle')
      .attr('fill', d => {
        if (!d.data.isAlive) return '#9A928A';
        if (d.data.id === 'root') return 'var(--nasab-gold)';
        return '#E8E2D9';
      })
      .attr('font-size', d => d.data.id === 'root' ? '11px' : '10px')
      .attr('font-weight', d => d.data.id === 'root' ? '700' : '500')
      .attr('font-family', 'IBM Plex Sans Arabic, sans-serif')
      .attr('pointer-events', 'none')
      .text(d => {
        const parts = d.data.name.split(' ');
        return parts[0] + (parts[1] ? ' ' + parts[1] : '');
      });

    // Birth year
    nodeGroups.append('text')
      .attr('y', d => RADIUS(d) + 26)
      .attr('text-anchor', 'middle')
      .attr('fill', '#9A928A')
      .attr('font-size', '9px')
      .attr('font-family', 'IBM Plex Sans Arabic, sans-serif')
      .attr('pointer-events', 'none')
      .text(d => d.data.birthYear ? `${d.data.birthYear}${!d.data.isAlive && d.data.deathYear ? ' — ' + d.data.deathYear : ''}` : '');

    // Achievements star badge
    nodeGroups.filter(d => !!(d.data.achievements && d.data.achievements.length > 0))
      .append('text')
      .attr('x', d => RADIUS(d) - 4)
      .attr('y', d => -RADIUS(d) + 4)
      .attr('text-anchor', 'middle')
      .attr('font-size', '10px')
      .attr('pointer-events', 'none')
      .text('⭐');

    // Generation label on right side (only for gen 1-3)
    g.append('g').attr('class', 'gen-labels').selectAll('text.gen')
      .data([1, 2, 3, 4, 5])
      .join('text')
      .attr('class', 'gen')
      .attr('x', W - initX - 40)
      .attr('y', d => initY + (d - 1) * nodeH - 10)
      .attr('fill', 'rgba(var(--nasab-gold-rgb), 0.3)')
      .attr('font-size', '10px')
      .attr('font-family', 'IBM Plex Sans Arabic, sans-serif')
      .attr('text-anchor', 'start')
      .text(d => `الجيل ${['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس'][d - 1]}`);

    // Stats
    setStats({
      total: nodes.length,
      alive: nodes.filter(n => (n as TreeNode).data.isAlive).length,
      generations: 5,
    });

  }, [highlightedId, filterGen, viewMode]);

  // Search highlight
  useEffect(() => {
    if (searchQuery.trim()) {
      const found = familyMembers.find(m =>
        m.name.includes(searchQuery) || (m.nameEn && m.nameEn.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      if (found) setHighlightedId(found.id);
    } else {
      setHighlightedId(null);
    }
  }, [searchQuery]);

  useEffect(() => { drawTree(); }, [drawTree]);

  useEffect(() => {
    const handleResize = () => drawTree();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawTree]);

  // Story mode
  useEffect(() => {
    if (!storyMode) return;
    setStoryGen(1);
    const interval = setInterval(() => {
      setStoryGen(prev => {
        if (prev >= 5) { setStoryMode(false); return 1; }
        return prev + 1;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [storyMode]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim()) {
      const found = familyMembers.find(m => m.name.includes(q));
      if (found) { setSelected({ ...found, children: undefined }); setHighlightedId(found.id); }
    } else {
      setHighlightedId(null);
    }
  };

  return (
    <div className="resp-stack" style={{ display: 'flex', height: 'var(--page-h)', overflow: 'hidden' }}>

      {/* TREE CANVAS */}
      <div ref={containerRef} className="tree-canvas" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <svg ref={svgRef} style={{ width: '100%', height: '100%', display: 'block' }} />

        {/* TOOLBAR */}
        <div style={{
          position: 'absolute', top: '16px', right: '16px', left: selected ? '16px' : '16px',
          display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap',
          zIndex: 10,
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, maxWidth: '280px' }}>
            <input
              className="nasab-input"
              placeholder="🔍  ابحث باسم الفرد..."
              value={searchQuery}
              onChange={handleSearch}
              style={{ height: '40px', fontSize: '13px', background: 'rgba(13,11,9,0.85)' }}
            />
          </div>

          {/* Generation Filter */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {[null, 1, 2, 3, 4, 5].map(gen => (
              <button key={String(gen)} onClick={() => setFilterGen(gen)}
                style={{
                  padding: '6px 12px', borderRadius: '8px', fontSize: '12px', cursor: 'pointer',
                  background: filterGen === gen ? 'rgba(var(--nasab-gold-rgb), 0.3)' : 'rgba(13,11,9,0.8)',
                  border: filterGen === gen ? '1px solid var(--nasab-gold)' : '1px solid rgba(var(--nasab-gold-rgb), 0.2)',
                  color: filterGen === gen ? 'var(--nasab-gold)' : '#E8E2D9',
                  transition: 'all 0.2s',
                }}>
                {gen === null ? 'الكل' : `ج${gen}`}
              </button>
            ))}
          </div>

          {/* View Mode */}
          <button onClick={() => setViewMode(v => v === 'tree' ? 'galaxy' : 'tree')}
            className="btn-ghost" style={{ padding: '7px 14px', fontSize: '12px', background: 'rgba(13,11,9,0.85)' }}>
            {viewMode === 'tree' ? '✨ وضع المجرة' : '🌳 وضع الشجرة'}
          </button>

          {/* Story Mode */}
          <button onClick={() => setStoryMode(!storyMode)}
            className={storyMode ? 'btn-primary' : 'btn-ghost'}
            style={{ padding: '7px 14px', fontSize: '12px', background: storyMode ? undefined : 'rgba(13,11,9,0.85)' }}>
            {storyMode ? '⏹ إيقاف القصة' : '⚡ وضع القصة'}
          </button>
        </div>

        {/* STATS BAR */}
        <div style={{
          position: 'absolute', bottom: '16px', right: '16px',
          display: 'flex', gap: '10px', zIndex: 10,
        }}>
          {[
            { label: 'إجمالي الأفراد', value: stats.total, icon: '👥' },
            { label: 'على قيد الحياة', value: stats.alive, icon: '🌿' },
            { label: 'الأجيال الموثقة', value: stats.generations, icon: '📖' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'rgba(13,11,9,0.85)',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)',
              borderRadius: '10px', padding: '8px 14px',
              display: 'flex', gap: '8px', alignItems: 'center',
            }}>
              <span style={{ fontSize: '14px' }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)' }}>{s.value}</div>
                <div style={{ fontSize: '10px', color: '#9A928A' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* STORY MODE OVERLAY */}
        {storyMode && (
          <div style={{
            position: 'absolute', bottom: '70px', left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(13,11,9,0.9)', border: '1px solid rgba(var(--nasab-gold-rgb), 0.3)',
            borderRadius: '14px', padding: '16px 24px', textAlign: 'center',
            backdropFilter: 'blur(20px)', zIndex: 20, minWidth: '300px',
          }}>
            <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '4px', letterSpacing: '0.1em' }}>وضع القصة — عائلة الأمين</div>
            <div className="gold-shimmer" style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>
              {['الجيل الأول', 'الجيل الثاني', 'الجيل الثالث', 'الجيل الرابع', 'الجيل الخامس'][storyGen - 1]}
            </div>
            <div style={{ fontSize: '12px', color: '#E8E2D9' }}>
              {[
                'إبراهيم محمد الأمين — تاجر بارز في الرياض 1880',
                'ثلاثة أبناء ينتشرون في الرياض وجدة والدمام',
                'عائلات متميزة في الطب والأعمال والدين والهندسة',
                'جيل الانفتاح والتقنية والقيادة والريادة',
                'جيل الوطن والمستقبل والأحلام الكبيرة 2026',
              ][storyGen - 1]}
            </div>
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '10px' }}>
              {[1, 2, 3, 4, 5].map(g => (
                <div key={g} style={{
                  width: g === storyGen ? '20px' : '6px', height: '6px',
                  background: g === storyGen ? 'var(--nasab-gold)' : 'rgba(var(--nasab-gold-rgb), 0.3)',
                  borderRadius: '3px', transition: 'all 0.4s ease',
                }} />
              ))}
            </div>
          </div>
        )}

        {/* LEGEND */}
        <div className="tree-legend" style={{
          position: 'absolute', bottom: '16px', left: '16px',
          background: 'rgba(13,11,9,0.85)', border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
          borderRadius: '10px', padding: '10px 14px', zIndex: 10,
          display: 'flex', flexDirection: 'column', gap: '6px',
        }}>
          {[
            { color: 'rgba(106,176,232,0.8)', label: 'ذكر / على قيد الحياة' },
            { color: 'rgba(220,120,160,0.8)', label: 'أنثى / على قيد الحياة' },
            { color: 'rgba(100,100,100,0.6)', label: 'متوفى — رحمه الله' },
            { color: 'var(--nasab-gold)', label: 'الجد المؤسس' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ width: '12px', height: '12px', background: l.color, borderRadius: '50%', flexShrink: 0 }} />
              <span style={{ fontSize: '11px', color: '#E8E2D9' }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SIDE PANEL — Member Profile */}
      {selected && (
        <div style={{
          width: '300px', flexShrink: 0,
          background: 'rgba(28,25,22,0.97)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
          display: 'flex', flexDirection: 'column',
          overflowY: 'auto',
        }}>
          {/* Header */}
          <div style={{
            padding: '20px',
            background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.12), rgba(var(--nasab-gold-rgb), 0.03))',
            borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
            position: 'relative',
          }}>
            <button
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute', top: '12px', left: '12px',
                background: 'rgba(255,255,255,0.08)', border: 'none',
                borderRadius: '6px', padding: '4px 8px', cursor: 'pointer',
                color: '#9A928A', fontSize: '16px',
              }}>✕</button>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '72px', height: '72px',
                background: selected.isAlive
                  ? (selected.gender === 'male'
                    ? 'linear-gradient(135deg, rgba(26,58,92,0.9), rgba(106,176,232,0.4))'
                    : 'linear-gradient(135deg, rgba(93,40,60,0.9), rgba(220,120,160,0.4))')
                  : 'rgba(50,45,40,0.8)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '26px', fontWeight: '800', color: '#FAFAF8',
                border: `3px solid ${selected.isAlive ? GENDER_COLORS[selected.gender].stroke : 'rgba(100,100,100,0.3)'}`,
                boxShadow: selected.isAlive ? `0 0 20px ${GENDER_COLORS[selected.gender].glow}` : 'none',
              }}>
                {selected.name.charAt(0)}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{selected.name}</div>
                {selected.nameEn && <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '2px' }}>{selected.nameEn}</div>}
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '8px', flexWrap: 'wrap' }}>
                  <span className={`badge ${selected.isAlive ? 'badge-green' : ''}`} style={!selected.isAlive ? { background: 'rgba(100,100,100,0.15)', color: '#888', border: '1px solid rgba(100,100,100,0.3)' } : {}}>
                    {selected.isAlive ? '● حي يُرزق' : '🕯️ رحمه الله'}
                  </span>
                  <span className="badge badge-blue">الجيل {['الأول','الثاني','الثالث','الرابع','الخامس'][selected.generation - 1]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

            {/* Info Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                { label: 'سنة الميلاد', value: selected.birthYear?.toString() || '—' },
                { label: selected.deathYear ? 'سنة الوفاة' : 'المدينة', value: selected.deathYear?.toString() || selected.city || '—' },
                { label: 'المهنة', value: selected.profession || '—' },
                { label: 'الجنس', value: selected.gender === 'male' ? '👨 ذكر' : '👩 أنثى' },
              ].map((item, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)', borderRadius: '8px', padding: '10px',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <div style={{ fontSize: '10px', color: '#9A928A', marginBottom: '3px' }}>{item.label}</div>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#E8E2D9' }}>{item.value}</div>
                </div>
              ))}
            </div>

            {/* Kinship */}
            <div style={{ background: 'rgba(var(--nasab-gold-rgb), 0.06)', borderRadius: '10px', padding: '12px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)' }}>
              <div style={{ fontSize: '11px', color: 'var(--nasab-gold)', marginBottom: '6px', fontWeight: '600' }}>صلة القرابة بك</div>
              <div style={{ fontSize: '13px', color: '#E8E2D9' }}>
                {selected.generation === 1 ? 'الجد الأكبر للعائلة' :
                  selected.generation === 2 ? 'جد / أو عم كبير' :
                    selected.generation === 3 ? 'عم / أو خال' :
                      selected.generation === 4 ? 'ابن عم أول' : 'ابن عم ثاني'}
              </div>
            </div>

            {/* Bio */}
            {selected.bio && (
              <div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--nasab-gold)', marginBottom: '6px' }}>نبذة</div>
                <div style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.6, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{selected.bio}</div>
              </div>
            )}

            {/* Achievements */}
            {selected.achievements && selected.achievements.length > 0 && (
              <div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--nasab-gold)', marginBottom: '8px' }}>🏆 الإنجازات</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {selected.achievements.map((a, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: '8px', alignItems: 'center',
                      padding: '8px', background: 'rgba(76,175,121,0.08)',
                      borderRadius: '8px', border: '1px solid rgba(76,175,121,0.15)',
                    }}>
                      <span style={{ fontSize: '14px' }}>⭐</span>
                      <span style={{ fontSize: '12px', color: '#E8E2D9' }}>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Children count */}
            {selected.children && selected.children.length > 0 && (
              <div style={{
                background: 'rgba(var(--nasab-gold-rgb), 0.05)', borderRadius: '10px', padding: '12px',
                border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)', display: 'flex', gap: '10px', alignItems: 'center',
              }}>
                <span style={{ fontSize: '22px' }}>👨‍👩‍👧‍👦</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)' }}>{selected.children.length}</div>
                  <div style={{ fontSize: '11px', color: '#9A928A' }}>أبناء مسجلون</div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="gold-divider" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button className="btn-primary" style={{ justifyContent: 'center' }}>
                📁 عرض الملف الكامل
              </button>
              <button className="btn-ghost" style={{ justifyContent: 'center' }}>
                💬 تواصل معه
              </button>
              <button className="btn-ghost" style={{ justifyContent: 'center', fontSize: '12px' }}>
                🖨️ طباعة شهادة النسب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
