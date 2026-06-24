class CreateActivities < ActiveRecord::Migration[8.1]
  def change
    create_table :activities do |t|
      t.string :name
      t.text :description
      t.string :tags, array: true, default: []
      t.string :link

      t.timestamps
    end
  end
end
