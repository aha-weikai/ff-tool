import { useState } from 'react'
import { useDrag } from 'react-dnd'

const system = [
  {
    title: '暂存区',
    icon: ''
  },
  {
    title: '收藏夹',
    icon: ''
  },
  {
    title: '所有的',
    icon: ''
  },
  {
    title: '回收站',
    icon: ''
  }
]

export default function Snippet() {
  const [offsetX, setOffsetX] = useState(0)
  const [offsetY, setOffsetY] = useState(0)
  const [{ isDragging }, drag]: any = useDrag(() => ({
    type: 'box',
    item: { id: 'line', type: 'box' },
    end(item, monitor) {
      console.log(item, '---', monitor)
      let top = 0,
        left = 0
      if (monitor.didDrop()) {
        const dropRes = monitor.getDropResult() as any //获取拖拽对象所处容器的数据
        if (dropRes) {
          top = dropRes.top
          left = dropRes.left
        }
        console.log(dropRes)
        setOffsetX((offsetX) => offsetX + left)
        setOffsetY((offsetY) => offsetY + top)
      } else {
        setOffsetX(0)
        setOffsetY(0)
      }
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    })
  }))

  return (
    <div className="flex h-screen w-screen">
      <div className="min-w-32">
        <div>系统</div>
        <div> 暂存区</div>
        <br />
        收藏夹
        <br />
        所有的
        <br />
        回收站
        <br />
        <div>分类</div>
      </div>
      <div className="w-1 h-11 bg-neutral-600" ref={drag} id="line"></div>
      <div className="min-w-40">
        搜索
        <br />
        列表
      </div>
      <div className="flex-1 bg-slate-500">
        标题
        <br />
        创建时间/标签/描述
        <br />
        code
      </div>
    </div>
  )
}
