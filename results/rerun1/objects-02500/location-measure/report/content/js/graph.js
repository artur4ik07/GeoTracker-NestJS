/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 843.0, "series": [{"data": [[0.0, 24.0], [0.1, 58.0], [0.2, 66.0], [0.3, 72.0], [0.4, 81.0], [0.5, 85.0], [0.6, 91.0], [0.7, 95.0], [0.8, 99.0], [0.9, 102.0], [1.0, 106.0], [1.1, 109.0], [1.2, 115.0], [1.3, 119.0], [1.4, 123.0], [1.5, 126.0], [1.6, 132.0], [1.7, 138.0], [1.8, 141.0], [1.9, 144.0], [2.0, 147.0], [2.1, 151.0], [2.2, 155.0], [2.3, 159.0], [2.4, 161.0], [2.5, 164.0], [2.6, 166.0], [2.7, 169.0], [2.8, 170.0], [2.9, 172.0], [3.0, 174.0], [3.1, 175.0], [3.2, 176.0], [3.3, 177.0], [3.4, 178.0], [3.5, 179.0], [3.6, 180.0], [3.7, 181.0], [3.8, 183.0], [3.9, 184.0], [4.0, 184.0], [4.1, 185.0], [4.2, 186.0], [4.3, 186.0], [4.4, 187.0], [4.5, 187.0], [4.6, 188.0], [4.7, 188.0], [4.8, 189.0], [4.9, 189.0], [5.0, 190.0], [5.1, 190.0], [5.2, 191.0], [5.3, 192.0], [5.4, 192.0], [5.5, 193.0], [5.6, 193.0], [5.7, 194.0], [5.8, 194.0], [5.9, 195.0], [6.0, 195.0], [6.1, 196.0], [6.2, 197.0], [6.3, 197.0], [6.4, 198.0], [6.5, 198.0], [6.6, 199.0], [6.7, 200.0], [6.8, 200.0], [6.9, 201.0], [7.0, 202.0], [7.1, 202.0], [7.2, 203.0], [7.3, 203.0], [7.4, 204.0], [7.5, 204.0], [7.6, 204.0], [7.7, 205.0], [7.8, 205.0], [7.9, 205.0], [8.0, 206.0], [8.1, 206.0], [8.2, 206.0], [8.3, 207.0], [8.4, 207.0], [8.5, 207.0], [8.6, 208.0], [8.7, 208.0], [8.8, 208.0], [8.9, 209.0], [9.0, 209.0], [9.1, 210.0], [9.2, 210.0], [9.3, 210.0], [9.4, 211.0], [9.5, 211.0], [9.6, 211.0], [9.7, 211.0], [9.8, 212.0], [9.9, 212.0], [10.0, 212.0], [10.1, 213.0], [10.2, 213.0], [10.3, 213.0], [10.4, 214.0], [10.5, 214.0], [10.6, 214.0], [10.7, 215.0], [10.8, 215.0], [10.9, 215.0], [11.0, 215.0], [11.1, 216.0], [11.2, 216.0], [11.3, 216.0], [11.4, 216.0], [11.5, 217.0], [11.6, 217.0], [11.7, 217.0], [11.8, 217.0], [11.9, 218.0], [12.0, 218.0], [12.1, 218.0], [12.2, 218.0], [12.3, 218.0], [12.4, 219.0], [12.5, 219.0], [12.6, 219.0], [12.7, 219.0], [12.8, 220.0], [12.9, 220.0], [13.0, 220.0], [13.1, 220.0], [13.2, 220.0], [13.3, 221.0], [13.4, 221.0], [13.5, 221.0], [13.6, 222.0], [13.7, 222.0], [13.8, 222.0], [13.9, 222.0], [14.0, 222.0], [14.1, 223.0], [14.2, 223.0], [14.3, 223.0], [14.4, 223.0], [14.5, 223.0], [14.6, 223.0], [14.7, 224.0], [14.8, 224.0], [14.9, 224.0], [15.0, 224.0], [15.1, 224.0], [15.2, 225.0], [15.3, 225.0], [15.4, 225.0], [15.5, 225.0], [15.6, 225.0], [15.7, 226.0], [15.8, 226.0], [15.9, 226.0], [16.0, 226.0], [16.1, 227.0], [16.2, 227.0], [16.3, 227.0], [16.4, 227.0], [16.5, 227.0], [16.6, 228.0], [16.7, 228.0], [16.8, 228.0], [16.9, 228.0], [17.0, 228.0], [17.1, 229.0], [17.2, 229.0], [17.3, 229.0], [17.4, 229.0], [17.5, 229.0], [17.6, 230.0], [17.7, 230.0], [17.8, 230.0], [17.9, 230.0], [18.0, 231.0], [18.1, 231.0], [18.2, 231.0], [18.3, 231.0], [18.4, 231.0], [18.5, 231.0], [18.6, 232.0], [18.7, 232.0], [18.8, 232.0], [18.9, 232.0], [19.0, 232.0], [19.1, 233.0], [19.2, 233.0], [19.3, 233.0], [19.4, 233.0], [19.5, 233.0], [19.6, 234.0], [19.7, 234.0], [19.8, 234.0], [19.9, 234.0], [20.0, 234.0], [20.1, 235.0], [20.2, 235.0], [20.3, 235.0], [20.4, 235.0], [20.5, 235.0], [20.6, 235.0], [20.7, 235.0], [20.8, 236.0], [20.9, 236.0], [21.0, 236.0], [21.1, 236.0], [21.2, 236.0], [21.3, 236.0], [21.4, 237.0], [21.5, 237.0], [21.6, 237.0], [21.7, 237.0], [21.8, 237.0], [21.9, 237.0], [22.0, 237.0], [22.1, 238.0], [22.2, 238.0], [22.3, 238.0], [22.4, 238.0], [22.5, 238.0], [22.6, 238.0], [22.7, 239.0], [22.8, 239.0], [22.9, 239.0], [23.0, 239.0], [23.1, 239.0], [23.2, 239.0], [23.3, 239.0], [23.4, 240.0], [23.5, 240.0], [23.6, 240.0], [23.7, 240.0], [23.8, 240.0], [23.9, 240.0], [24.0, 240.0], [24.1, 241.0], [24.2, 241.0], [24.3, 241.0], [24.4, 241.0], [24.5, 241.0], [24.6, 241.0], [24.7, 242.0], [24.8, 242.0], [24.9, 242.0], [25.0, 242.0], [25.1, 242.0], [25.2, 242.0], [25.3, 242.0], [25.4, 243.0], [25.5, 243.0], [25.6, 243.0], [25.7, 243.0], [25.8, 243.0], [25.9, 243.0], [26.0, 244.0], [26.1, 244.0], [26.2, 244.0], [26.3, 244.0], [26.4, 244.0], [26.5, 244.0], [26.6, 244.0], [26.7, 245.0], [26.8, 245.0], [26.9, 245.0], [27.0, 245.0], [27.1, 245.0], [27.2, 245.0], [27.3, 245.0], [27.4, 246.0], [27.5, 246.0], [27.6, 246.0], [27.7, 246.0], [27.8, 246.0], [27.9, 246.0], [28.0, 247.0], [28.1, 247.0], [28.2, 247.0], [28.3, 247.0], [28.4, 247.0], [28.5, 248.0], [28.6, 248.0], [28.7, 248.0], [28.8, 248.0], [28.9, 248.0], [29.0, 248.0], [29.1, 249.0], [29.2, 249.0], [29.3, 249.0], [29.4, 249.0], [29.5, 249.0], [29.6, 249.0], [29.7, 249.0], [29.8, 250.0], [29.9, 250.0], [30.0, 250.0], [30.1, 250.0], [30.2, 250.0], [30.3, 250.0], [30.4, 251.0], [30.5, 251.0], [30.6, 251.0], [30.7, 251.0], [30.8, 251.0], [30.9, 251.0], [31.0, 251.0], [31.1, 252.0], [31.2, 252.0], [31.3, 252.0], [31.4, 252.0], [31.5, 252.0], [31.6, 252.0], [31.7, 252.0], [31.8, 253.0], [31.9, 253.0], [32.0, 253.0], [32.1, 253.0], [32.2, 253.0], [32.3, 253.0], [32.4, 254.0], [32.5, 254.0], [32.6, 254.0], [32.7, 254.0], [32.8, 254.0], [32.9, 254.0], [33.0, 255.0], [33.1, 255.0], [33.2, 255.0], [33.3, 255.0], [33.4, 255.0], [33.5, 256.0], [33.6, 256.0], [33.7, 256.0], [33.8, 256.0], [33.9, 256.0], [34.0, 256.0], [34.1, 256.0], [34.2, 257.0], [34.3, 257.0], [34.4, 257.0], [34.5, 257.0], [34.6, 257.0], [34.7, 257.0], [34.8, 258.0], [34.9, 258.0], [35.0, 258.0], [35.1, 258.0], [35.2, 258.0], [35.3, 258.0], [35.4, 259.0], [35.5, 259.0], [35.6, 259.0], [35.7, 259.0], [35.8, 259.0], [35.9, 259.0], [36.0, 260.0], [36.1, 260.0], [36.2, 260.0], [36.3, 260.0], [36.4, 260.0], [36.5, 260.0], [36.6, 261.0], [36.7, 261.0], [36.8, 261.0], [36.9, 261.0], [37.0, 261.0], [37.1, 262.0], [37.2, 262.0], [37.3, 262.0], [37.4, 262.0], [37.5, 263.0], [37.6, 263.0], [37.7, 263.0], [37.8, 263.0], [37.9, 264.0], [38.0, 264.0], [38.1, 264.0], [38.2, 264.0], [38.3, 265.0], [38.4, 265.0], [38.5, 265.0], [38.6, 265.0], [38.7, 265.0], [38.8, 266.0], [38.9, 266.0], [39.0, 266.0], [39.1, 266.0], [39.2, 266.0], [39.3, 267.0], [39.4, 267.0], [39.5, 267.0], [39.6, 267.0], [39.7, 268.0], [39.8, 268.0], [39.9, 268.0], [40.0, 268.0], [40.1, 269.0], [40.2, 269.0], [40.3, 269.0], [40.4, 269.0], [40.5, 270.0], [40.6, 270.0], [40.7, 270.0], [40.8, 270.0], [40.9, 271.0], [41.0, 271.0], [41.1, 271.0], [41.2, 271.0], [41.3, 272.0], [41.4, 272.0], [41.5, 272.0], [41.6, 272.0], [41.7, 272.0], [41.8, 273.0], [41.9, 273.0], [42.0, 273.0], [42.1, 273.0], [42.2, 273.0], [42.3, 274.0], [42.4, 274.0], [42.5, 274.0], [42.6, 274.0], [42.7, 274.0], [42.8, 275.0], [42.9, 275.0], [43.0, 275.0], [43.1, 275.0], [43.2, 276.0], [43.3, 276.0], [43.4, 276.0], [43.5, 276.0], [43.6, 277.0], [43.7, 277.0], [43.8, 277.0], [43.9, 277.0], [44.0, 277.0], [44.1, 278.0], [44.2, 278.0], [44.3, 278.0], [44.4, 279.0], [44.5, 279.0], [44.6, 279.0], [44.7, 279.0], [44.8, 280.0], [44.9, 280.0], [45.0, 280.0], [45.1, 280.0], [45.2, 280.0], [45.3, 281.0], [45.4, 281.0], [45.5, 281.0], [45.6, 282.0], [45.7, 282.0], [45.8, 282.0], [45.9, 282.0], [46.0, 283.0], [46.1, 283.0], [46.2, 283.0], [46.3, 284.0], [46.4, 284.0], [46.5, 284.0], [46.6, 285.0], [46.7, 285.0], [46.8, 285.0], [46.9, 285.0], [47.0, 286.0], [47.1, 286.0], [47.2, 286.0], [47.3, 286.0], [47.4, 287.0], [47.5, 287.0], [47.6, 287.0], [47.7, 287.0], [47.8, 288.0], [47.9, 288.0], [48.0, 288.0], [48.1, 288.0], [48.2, 289.0], [48.3, 289.0], [48.4, 289.0], [48.5, 290.0], [48.6, 290.0], [48.7, 290.0], [48.8, 290.0], [48.9, 291.0], [49.0, 291.0], [49.1, 291.0], [49.2, 292.0], [49.3, 292.0], [49.4, 292.0], [49.5, 293.0], [49.6, 293.0], [49.7, 293.0], [49.8, 294.0], [49.9, 294.0], [50.0, 294.0], [50.1, 294.0], [50.2, 295.0], [50.3, 295.0], [50.4, 296.0], [50.5, 296.0], [50.6, 296.0], [50.7, 296.0], [50.8, 297.0], [50.9, 297.0], [51.0, 297.0], [51.1, 297.0], [51.2, 298.0], [51.3, 298.0], [51.4, 298.0], [51.5, 299.0], [51.6, 299.0], [51.7, 300.0], [51.8, 300.0], [51.9, 300.0], [52.0, 301.0], [52.1, 301.0], [52.2, 302.0], [52.3, 302.0], [52.4, 303.0], [52.5, 303.0], [52.6, 303.0], [52.7, 304.0], [52.8, 304.0], [52.9, 304.0], [53.0, 305.0], [53.1, 305.0], [53.2, 305.0], [53.3, 306.0], [53.4, 306.0], [53.5, 306.0], [53.6, 307.0], [53.7, 307.0], [53.8, 308.0], [53.9, 308.0], [54.0, 309.0], [54.1, 309.0], [54.2, 310.0], [54.3, 310.0], [54.4, 310.0], [54.5, 311.0], [54.6, 311.0], [54.7, 312.0], [54.8, 312.0], [54.9, 312.0], [55.0, 313.0], [55.1, 313.0], [55.2, 314.0], [55.3, 314.0], [55.4, 314.0], [55.5, 315.0], [55.6, 315.0], [55.7, 316.0], [55.8, 316.0], [55.9, 316.0], [56.0, 317.0], [56.1, 317.0], [56.2, 318.0], [56.3, 318.0], [56.4, 318.0], [56.5, 319.0], [56.6, 319.0], [56.7, 320.0], [56.8, 320.0], [56.9, 320.0], [57.0, 321.0], [57.1, 321.0], [57.2, 321.0], [57.3, 321.0], [57.4, 322.0], [57.5, 322.0], [57.6, 323.0], [57.7, 323.0], [57.8, 323.0], [57.9, 324.0], [58.0, 324.0], [58.1, 324.0], [58.2, 325.0], [58.3, 325.0], [58.4, 325.0], [58.5, 326.0], [58.6, 326.0], [58.7, 327.0], [58.8, 327.0], [58.9, 328.0], [59.0, 328.0], [59.1, 329.0], [59.2, 329.0], [59.3, 330.0], [59.4, 330.0], [59.5, 331.0], [59.6, 332.0], [59.7, 332.0], [59.8, 333.0], [59.9, 333.0], [60.0, 333.0], [60.1, 334.0], [60.2, 334.0], [60.3, 335.0], [60.4, 335.0], [60.5, 336.0], [60.6, 336.0], [60.7, 337.0], [60.8, 337.0], [60.9, 337.0], [61.0, 338.0], [61.1, 338.0], [61.2, 339.0], [61.3, 339.0], [61.4, 340.0], [61.5, 340.0], [61.6, 341.0], [61.7, 342.0], [61.8, 342.0], [61.9, 343.0], [62.0, 343.0], [62.1, 344.0], [62.2, 344.0], [62.3, 344.0], [62.4, 345.0], [62.5, 345.0], [62.6, 346.0], [62.7, 347.0], [62.8, 347.0], [62.9, 348.0], [63.0, 348.0], [63.1, 349.0], [63.2, 349.0], [63.3, 350.0], [63.4, 350.0], [63.5, 351.0], [63.6, 351.0], [63.7, 352.0], [63.8, 352.0], [63.9, 353.0], [64.0, 353.0], [64.1, 353.0], [64.2, 354.0], [64.3, 354.0], [64.4, 355.0], [64.5, 355.0], [64.6, 355.0], [64.7, 356.0], [64.8, 356.0], [64.9, 357.0], [65.0, 357.0], [65.1, 358.0], [65.2, 359.0], [65.3, 359.0], [65.4, 359.0], [65.5, 360.0], [65.6, 360.0], [65.7, 361.0], [65.8, 361.0], [65.9, 362.0], [66.0, 362.0], [66.1, 363.0], [66.2, 363.0], [66.3, 364.0], [66.4, 364.0], [66.5, 365.0], [66.6, 365.0], [66.7, 366.0], [66.8, 366.0], [66.9, 367.0], [67.0, 367.0], [67.1, 368.0], [67.2, 368.0], [67.3, 369.0], [67.4, 369.0], [67.5, 370.0], [67.6, 370.0], [67.7, 371.0], [67.8, 371.0], [67.9, 372.0], [68.0, 372.0], [68.1, 373.0], [68.2, 373.0], [68.3, 374.0], [68.4, 374.0], [68.5, 374.0], [68.6, 375.0], [68.7, 375.0], [68.8, 376.0], [68.9, 376.0], [69.0, 377.0], [69.1, 377.0], [69.2, 378.0], [69.3, 378.0], [69.4, 379.0], [69.5, 380.0], [69.6, 381.0], [69.7, 381.0], [69.8, 382.0], [69.9, 383.0], [70.0, 383.0], [70.1, 384.0], [70.2, 384.0], [70.3, 384.0], [70.4, 385.0], [70.5, 386.0], [70.6, 386.0], [70.7, 387.0], [70.8, 387.0], [70.9, 388.0], [71.0, 388.0], [71.1, 389.0], [71.2, 390.0], [71.3, 390.0], [71.4, 391.0], [71.5, 391.0], [71.6, 392.0], [71.7, 392.0], [71.8, 393.0], [71.9, 394.0], [72.0, 394.0], [72.1, 395.0], [72.2, 395.0], [72.3, 396.0], [72.4, 396.0], [72.5, 397.0], [72.6, 397.0], [72.7, 398.0], [72.8, 398.0], [72.9, 399.0], [73.0, 399.0], [73.1, 400.0], [73.2, 400.0], [73.3, 400.0], [73.4, 401.0], [73.5, 402.0], [73.6, 403.0], [73.7, 403.0], [73.8, 404.0], [73.9, 404.0], [74.0, 405.0], [74.1, 405.0], [74.2, 406.0], [74.3, 406.0], [74.4, 407.0], [74.5, 407.0], [74.6, 408.0], [74.7, 409.0], [74.8, 409.0], [74.9, 410.0], [75.0, 410.0], [75.1, 411.0], [75.2, 412.0], [75.3, 412.0], [75.4, 413.0], [75.5, 414.0], [75.6, 414.0], [75.7, 415.0], [75.8, 415.0], [75.9, 416.0], [76.0, 417.0], [76.1, 418.0], [76.2, 418.0], [76.3, 419.0], [76.4, 419.0], [76.5, 420.0], [76.6, 421.0], [76.7, 421.0], [76.8, 422.0], [76.9, 423.0], [77.0, 423.0], [77.1, 424.0], [77.2, 425.0], [77.3, 425.0], [77.4, 426.0], [77.5, 426.0], [77.6, 427.0], [77.7, 428.0], [77.8, 428.0], [77.9, 429.0], [78.0, 430.0], [78.1, 430.0], [78.2, 431.0], [78.3, 432.0], [78.4, 432.0], [78.5, 433.0], [78.6, 433.0], [78.7, 434.0], [78.8, 434.0], [78.9, 435.0], [79.0, 436.0], [79.1, 436.0], [79.2, 437.0], [79.3, 438.0], [79.4, 438.0], [79.5, 439.0], [79.6, 440.0], [79.7, 440.0], [79.8, 441.0], [79.9, 441.0], [80.0, 442.0], [80.1, 442.0], [80.2, 443.0], [80.3, 444.0], [80.4, 444.0], [80.5, 445.0], [80.6, 446.0], [80.7, 446.0], [80.8, 447.0], [80.9, 448.0], [81.0, 449.0], [81.1, 449.0], [81.2, 450.0], [81.3, 450.0], [81.4, 451.0], [81.5, 452.0], [81.6, 453.0], [81.7, 453.0], [81.8, 454.0], [81.9, 454.0], [82.0, 454.0], [82.1, 455.0], [82.2, 456.0], [82.3, 456.0], [82.4, 457.0], [82.5, 457.0], [82.6, 458.0], [82.7, 459.0], [82.8, 459.0], [82.9, 460.0], [83.0, 460.0], [83.1, 461.0], [83.2, 462.0], [83.3, 462.0], [83.4, 463.0], [83.5, 464.0], [83.6, 465.0], [83.7, 466.0], [83.8, 466.0], [83.9, 467.0], [84.0, 468.0], [84.1, 469.0], [84.2, 469.0], [84.3, 470.0], [84.4, 471.0], [84.5, 472.0], [84.6, 473.0], [84.7, 473.0], [84.8, 474.0], [84.9, 475.0], [85.0, 476.0], [85.1, 476.0], [85.2, 477.0], [85.3, 478.0], [85.4, 478.0], [85.5, 479.0], [85.6, 480.0], [85.7, 480.0], [85.8, 481.0], [85.9, 481.0], [86.0, 482.0], [86.1, 483.0], [86.2, 483.0], [86.3, 484.0], [86.4, 484.0], [86.5, 485.0], [86.6, 485.0], [86.7, 486.0], [86.8, 486.0], [86.9, 487.0], [87.0, 488.0], [87.1, 488.0], [87.2, 489.0], [87.3, 490.0], [87.4, 491.0], [87.5, 491.0], [87.6, 492.0], [87.7, 493.0], [87.8, 493.0], [87.9, 494.0], [88.0, 495.0], [88.1, 496.0], [88.2, 496.0], [88.3, 497.0], [88.4, 498.0], [88.5, 498.0], [88.6, 499.0], [88.7, 499.0], [88.8, 500.0], [88.9, 501.0], [89.0, 501.0], [89.1, 502.0], [89.2, 503.0], [89.3, 504.0], [89.4, 504.0], [89.5, 505.0], [89.6, 506.0], [89.7, 507.0], [89.8, 507.0], [89.9, 508.0], [90.0, 509.0], [90.1, 511.0], [90.2, 511.0], [90.3, 512.0], [90.4, 513.0], [90.5, 514.0], [90.6, 515.0], [90.7, 516.0], [90.8, 517.0], [90.9, 518.0], [91.0, 519.0], [91.1, 520.0], [91.2, 520.0], [91.3, 521.0], [91.4, 522.0], [91.5, 523.0], [91.6, 523.0], [91.7, 524.0], [91.8, 525.0], [91.9, 526.0], [92.0, 526.0], [92.1, 527.0], [92.2, 528.0], [92.3, 528.0], [92.4, 529.0], [92.5, 530.0], [92.6, 531.0], [92.7, 532.0], [92.8, 532.0], [92.9, 533.0], [93.0, 534.0], [93.1, 535.0], [93.2, 536.0], [93.3, 537.0], [93.4, 537.0], [93.5, 538.0], [93.6, 539.0], [93.7, 540.0], [93.8, 541.0], [93.9, 542.0], [94.0, 544.0], [94.1, 545.0], [94.2, 546.0], [94.3, 547.0], [94.4, 548.0], [94.5, 549.0], [94.6, 550.0], [94.7, 551.0], [94.8, 552.0], [94.9, 553.0], [95.0, 554.0], [95.1, 555.0], [95.2, 556.0], [95.3, 557.0], [95.4, 558.0], [95.5, 559.0], [95.6, 560.0], [95.7, 561.0], [95.8, 562.0], [95.9, 563.0], [96.0, 566.0], [96.1, 567.0], [96.2, 569.0], [96.3, 571.0], [96.4, 573.0], [96.5, 574.0], [96.6, 576.0], [96.7, 577.0], [96.8, 579.0], [96.9, 581.0], [97.0, 582.0], [97.1, 583.0], [97.2, 584.0], [97.3, 584.0], [97.4, 586.0], [97.5, 587.0], [97.6, 588.0], [97.7, 591.0], [97.8, 593.0], [97.9, 595.0], [98.0, 596.0], [98.1, 598.0], [98.2, 601.0], [98.3, 603.0], [98.4, 606.0], [98.5, 608.0], [98.6, 610.0], [98.7, 614.0], [98.8, 615.0], [98.9, 617.0], [99.0, 619.0], [99.1, 621.0], [99.2, 623.0], [99.3, 624.0], [99.4, 626.0], [99.5, 629.0], [99.6, 632.0], [99.7, 639.0], [99.8, 647.0], [99.9, 660.0], [100.0, 843.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 7843.0, "series": [{"data": [[0.0, 142.0], [600.0, 309.0], [300.0, 3729.0], [700.0, 9.0], [100.0, 1022.0], [200.0, 7843.0], [800.0, 3.0], [400.0, 2728.0], [500.0, 1645.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 1939.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 15491.0, "series": [{"data": [[0.0, 15491.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1939.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 9.04, "minX": 1.79685114E12, "maxY": 49.86432329564538, "series": [{"data": [[1.7968512E12, 47.64813503305005], [1.79685126E12, 49.86432329564538], [1.79685114E12, 9.04]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685126E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 94.76666666666668, "minX": 1.0, "maxY": 596.4375000000001, "series": [{"data": [[32.0, 273.5652173913043], [33.0, 295.30000000000007], [34.0, 200.33333333333331], [35.0, 196.17142857142855], [36.0, 272.11764705882354], [37.0, 345.43333333333334], [38.0, 251.00000000000003], [39.0, 255.25806451612905], [40.0, 273.0869565217392], [41.0, 397.73333333333335], [42.0, 472.36363636363643], [43.0, 596.4375000000001], [44.0, 463.88888888888897], [45.0, 288.3870967741936], [46.0, 268.6857142857143], [47.0, 279.4705882352942], [48.0, 286.2941176470589], [49.0, 339.25], [50.0, 336.2640366972481], [4.0, 396.5], [7.0, 437.25], [8.0, 511.42857142857144], [9.0, 156.41666666666669], [10.0, 161.0], [11.0, 201.73333333333332], [12.0, 161.7], [13.0, 170.87500000000003], [14.0, 94.76666666666668], [15.0, 102.29032258064517], [16.0, 127.38888888888887], [1.0, 408.0], [17.0, 221.7391304347826], [18.0, 124.55882352941177], [19.0, 139.58620689655174], [20.0, 136.8], [21.0, 140.54285714285714], [22.0, 128.96969696969694], [23.0, 230.60000000000002], [24.0, 258.344827586207], [25.0, 151.87804878048777], [26.0, 160.00000000000003], [27.0, 166.0810810810811], [28.0, 152.15151515151518], [29.0, 212.60000000000002], [30.0, 370.9], [31.0, 398.2222222222222]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.72857142857122, 329.94228341939123]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 74.16666666666667, "minX": 1.79685114E12, "maxY": 41211.5, "series": [{"data": [[1.7968512E12, 39084.01666666667], [1.79685126E12, 41211.5], [1.79685114E12, 115.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968512E12, 25133.6], [1.79685126E12, 26501.233333333334], [1.79685114E12, 74.16666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685126E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 219.15999999999997, "minX": 1.79685114E12, "maxY": 333.49740321057646, "series": [{"data": [[1.7968512E12, 333.49740321057646], [1.79685126E12, 326.88066718907487], [1.79685114E12, 219.15999999999997]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685126E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 218.68000000000004, "minX": 1.79685114E12, "maxY": 333.4773371104821, "series": [{"data": [[1.7968512E12, 333.4773371104821], [1.79685126E12, 326.87383857606665], [1.79685114E12, 218.68000000000004]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685126E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.9253330348147224, "minX": 1.79685114E12, "maxY": 94.0, "series": [{"data": [[1.7968512E12, 1.1598205854579733], [1.79685126E12, 0.9253330348147224], [1.79685114E12, 94.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685126E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 24.0, "minX": 1.79685114E12, "maxY": 843.0, "series": [{"data": [[1.7968512E12, 843.0], [1.79685126E12, 815.0], [1.79685114E12, 737.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968512E12, 521.0], [1.79685126E12, 499.0], [1.79685114E12, 728.6]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968512E12, 620.0], [1.79685126E12, 613.0], [1.79685114E12, 737.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968512E12, 558.0], [1.79685126E12, 546.0], [1.79685114E12, 735.2]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968512E12, 47.0], [1.79685126E12, 156.0], [1.79685114E12, 24.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968512E12, 299.0], [1.79685126E12, 288.0], [1.79685114E12, 65.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685126E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 65.0, "minX": 25.0, "maxY": 615.5, "series": [{"data": [[25.0, 65.0], [60.0, 505.5], [82.0, 615.5], [83.0, 583.0], [87.0, 574.0], [88.0, 516.5], [90.0, 541.0], [91.0, 510.5], [92.0, 437.0], [96.0, 86.0], [98.0, 521.0], [97.0, 500.0], [100.0, 511.0], [101.0, 483.0], [107.0, 332.0], [104.0, 514.5], [106.0, 484.0], [109.0, 547.0], [108.0, 456.0], [110.0, 454.0], [115.0, 419.5], [113.0, 449.0], [116.0, 338.0], [118.0, 425.5], [117.0, 453.0], [121.0, 413.0], [123.0, 438.0], [120.0, 493.0], [122.0, 356.0], [127.0, 342.0], [126.0, 358.5], [124.0, 285.0], [125.0, 421.0], [132.0, 315.0], [131.0, 278.5], [130.0, 327.0], [135.0, 391.0], [137.0, 132.0], [139.0, 237.0], [140.0, 273.0], [142.0, 329.5], [141.0, 349.0], [136.0, 336.0], [144.0, 261.0], [151.0, 283.0], [148.0, 321.0], [152.0, 269.0], [156.0, 282.0], [159.0, 282.0], [158.0, 277.0], [157.0, 293.0], [153.0, 343.0], [154.0, 295.0], [160.0, 294.0], [166.0, 277.5], [163.0, 316.0], [161.0, 246.0], [167.0, 272.0], [164.0, 287.5], [171.0, 276.0], [175.0, 263.0], [168.0, 253.5], [169.0, 267.0], [173.0, 281.0], [172.0, 262.0], [176.0, 261.0], [182.0, 235.0], [178.0, 308.5], [177.0, 251.0], [180.0, 251.0], [187.0, 294.0], [184.0, 258.0], [185.0, 261.0], [193.0, 254.0], [196.0, 230.5], [201.0, 212.0], [207.0, 233.0], [200.0, 216.0], [209.0, 221.0], [220.0, 225.0], [217.0, 228.0], [224.0, 223.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 224.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 65.0, "minX": 25.0, "maxY": 615.5, "series": [{"data": [[25.0, 65.0], [60.0, 505.5], [82.0, 615.5], [83.0, 583.0], [87.0, 574.0], [88.0, 516.5], [90.0, 541.0], [91.0, 510.5], [92.0, 437.0], [96.0, 86.0], [98.0, 521.0], [97.0, 500.0], [100.0, 511.0], [101.0, 483.0], [107.0, 332.0], [104.0, 514.5], [106.0, 484.0], [109.0, 547.0], [108.0, 456.0], [110.0, 454.0], [115.0, 419.5], [113.0, 449.0], [116.0, 338.0], [118.0, 425.5], [117.0, 453.0], [121.0, 413.0], [123.0, 438.0], [120.0, 493.0], [122.0, 356.0], [127.0, 342.0], [126.0, 358.5], [124.0, 285.0], [125.0, 421.0], [132.0, 315.0], [131.0, 278.5], [130.0, 327.0], [135.0, 391.0], [137.0, 132.0], [139.0, 237.0], [140.0, 273.0], [142.0, 329.5], [141.0, 349.0], [136.0, 336.0], [144.0, 261.0], [151.0, 283.0], [148.0, 320.5], [152.0, 269.0], [156.0, 282.0], [159.0, 282.0], [158.0, 277.0], [157.0, 293.0], [153.0, 343.0], [154.0, 295.0], [160.0, 294.0], [166.0, 277.5], [163.0, 316.0], [161.0, 246.0], [167.0, 272.0], [164.0, 287.5], [171.0, 276.0], [175.0, 263.0], [168.0, 253.5], [169.0, 267.0], [173.0, 281.0], [172.0, 262.0], [176.0, 261.0], [182.0, 235.0], [178.0, 308.5], [177.0, 251.0], [180.0, 251.0], [187.0, 294.0], [184.0, 258.0], [185.0, 261.0], [193.0, 254.0], [196.0, 230.5], [201.0, 212.0], [207.0, 233.0], [200.0, 216.0], [209.0, 221.0], [220.0, 225.0], [217.0, 228.0], [224.0, 223.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 224.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.5833333333333334, "minX": 1.79685114E12, "maxY": 148.05, "series": [{"data": [[1.7968512E12, 141.86666666666667], [1.79685126E12, 148.05], [1.79685114E12, 0.5833333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685126E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.4166666666666667, "minX": 1.79685114E12, "maxY": 148.88333333333333, "series": [{"data": [[1.7968512E12, 141.2], [1.79685126E12, 148.88333333333333], [1.79685114E12, 0.4166666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685126E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.4166666666666667, "minX": 1.79685114E12, "maxY": 148.88333333333333, "series": [{"data": [[1.7968512E12, 141.2], [1.79685126E12, 148.88333333333333], [1.79685114E12, 0.4166666666666667]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685126E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.4166666666666667, "minX": 1.79685114E12, "maxY": 148.88333333333333, "series": [{"data": [[1.7968512E12, 141.2], [1.79685126E12, 148.88333333333333], [1.79685114E12, 0.4166666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685126E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

