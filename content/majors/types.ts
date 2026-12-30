/** 专业入门任务以教育部目录的原始 code 为键（保留大写字母），
 * 终点仅填现有知识点 ID，不填目标 ID。联合终点由先修图自动回溯和去重。 */
export type Tracks=Record<string,[
  title:string, // 让学生做成的一件小事，约 10–22 字
  description:string, // 1 句解释它在本专业扮演的角色，写清所学方法的范围
  task:string, // 可独立检验的小任务，给足材料或说明数据获取方法和判准
  targets:string[], // 1–4 个有用且足以支撑任务的知识点
]>
